import {DatabaseSync} from 'node:sqlite'
import {randomBytes,timingSafeEqual} from 'node:crypto'
import {createServer} from 'node:http'
import {readFileSync,existsSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
const root=fileURLToPath(new URL('./public/',import.meta.url))
const json=(data,status=200)=>Response.json(data,{status})
const fail=(message,status=400)=>json({message},status)
const text=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n
const token=()=>randomBytes(32).toString('hex')
const iso=()=>new Date().toISOString()
const emailOk=s=>text(s,200)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
export function app(env=process.env,send=async payload=>{
 const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':env.BREVO_API_KEY,'content-type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error('Email provider unavailable')
}){
 const db=new DatabaseSync(env.DB_FILE||'./daniels.sqlite'),origin=env.PUBLIC_ORIGIN||'http://localhost:3000'
 db.exec(`PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY,title TEXT,starts TEXT,place TEXT,conference INTEGER,published INTEGER);
 CREATE TABLE IF NOT EXISTS requests(id INTEGER PRIMARY KEY,created TEXT,kind TEXT,person TEXT,email TEXT,subject TEXT,extra TEXT,body TEXT,eventId TEXT);
 CREATE UNIQUE INDEX IF NOT EXISTS one_ticket ON requests(eventId,email) WHERE kind='registration';
 CREATE TABLE IF NOT EXISTS newsletter(email TEXT PRIMARY KEY,confirm TEXT UNIQUE,leave TEXT UNIQUE,requested TEXT,confirmed TEXT);
 CREATE TABLE IF NOT EXISTS stats(day TEXT,metric TEXT,amount INTEGER,PRIMARY KEY(day,metric));
 CREATE TABLE IF NOT EXISTS outbox(id INTEGER PRIMARY KEY,recipient TEXT,subject TEXT,content TEXT,attempts INTEGER DEFAULT 0,retry INTEGER DEFAULT 0);`)
 const sql=q=>db.prepare(q)
 function count(name){sql('INSERT INTO stats VALUES(?,?,1) ON CONFLICT(day,metric) DO UPDATE SET amount=amount+1').run(iso().slice(0,10),name)}
 const mailReady=!!(env.BREVO_API_KEY&&emailOk(env.FROM_EMAIL))
 function queue(to,subject,content){sql('INSERT INTO outbox(recipient,subject,content) VALUES(?,?,?)').run(to,subject,content)}
 let busy=false
 async function flush(){
 if(!mailReady||busy)return
 busy=true
 try{for(const row of sql('SELECT * FROM outbox WHERE retry<=? AND attempts<8 LIMIT 12').all(Date.now())){
 try{await send({sender:{name:'Daniel’s Enterprise',email:env.FROM_EMAIL},to:[{email:row.recipient}],subject:row.subject,textContent:row.content});sql('DELETE FROM outbox WHERE id=?').run(row.id)}
 catch{sql('UPDATE outbox SET attempts=attempts+1,retry=? WHERE id=?').run(Date.now()+60000*2**row.attempts,row.id)}
 }}finally{busy=false}
 }
 const limits=new Map()
 function limited(k,n){const now=Date.now();if(limits.size>10000)for(const [key,value] of limits)if(value.end<now)limits.delete(key)
 const x=limits.get(k);if(!x||x.end<now){limits.set(k,{end:now+600000,n:1});return false}return ++x.n>n}
 async function handle(req,ip='local'){
 const url=new URL(req.url),path=url.pathname,post=req.method==='POST'
 if(!['POST','GET','HEAD'].includes(req.method))return fail('Method unavailable',405)
 if(post&&req.headers.get('origin')!==origin)return fail('Origin mismatch',403)
 if(path==='/confirm'||path==='/unsubscribe'){
 const code=url.searchParams.get('code')||'',confirm=path==='/confirm'
 if(!/^[a-f0-9]{64}$/.test(code))return fail('Invalid link.')
 const row=sql('SELECT * FROM newsletter WHERE '+(confirm?'confirm':'leave')+'=?').get(code)
 if(!row||(confirm&&Date.parse(row.requested)<Date.now()-86400000))return fail('Link expired. Please request a new one.')
 let title=confirm?'Confirm subscription':'Unsubscribe'
 if(post){
 if(confirm){sql('UPDATE newsletter SET confirmed=?,confirm=NULL WHERE email=?').run(iso(),row.email);count('confirmed');queue(row.email,'Welcome to Daniel’s Enterprise','Your subscription is confirmed. Unsubscribe at '+origin+'/unsubscribe?code='+row.leave);title='Subscription confirmed'}
 else{sql('DELETE FROM newsletter WHERE email=?').run(row.email);sql('DELETE FROM outbox WHERE recipient=? AND subject LIKE ?').run(row.email,'%subscription%');title='Unsubscribed'}
 }
 return new Response('<!doctype html><html lang=en><meta name=viewport content="width=device-width,initial-scale=1"><title>Daniel’s Enterprise</title><body style="font:18px system-ui;margin:10%;color:#102f3d"><h1>'+title+'</h1>'+(post?'<a href="/">Home</a>':'<form method=post><button style="padding:14px;background:#ffce19">'+title+'</button></form>'),{headers:{'content-type':'text/html;charset=utf-8'}})
 }
 if(!path.startsWith('/api/')){
 const file=path==='/'?'index.html':path==='/admin'?'admin.html':path.slice(1)
 if(file==='404.html'||post||!/^[-a-z0-9]+\.(html|js|css|jpeg|png|xml|txt|pdf)$/.test(file)||!existsSync(root+file))return new Response(readFileSync(root+'404.html'),{status:404,headers:{'content-type':'text/html;charset=utf-8'}})
 const ext=file.split('.').pop(),type={pdf:'application/pdf',html:'text/html',css:'text/css',js:'text/javascript',jpeg:'image/jpeg',png:'image/png',xml:'application/xml',txt:'text/plain'}[ext]
 return new Response(readFileSync(root+file),{headers:{'content-type':type+(type.startsWith('image')||ext==='pdf'?'':'; charset=utf-8'),'cache-control':type.startsWith('image')?'public,max-age=31536000,immutable':'no-cache'}})
 }
 if(path==='/api/events'&&!post)return json(sql('SELECT * FROM events WHERE published=1 AND starts>? ORDER BY starts').all(iso()))
 if(!post||!req.headers.get('content-type')?.startsWith('application/json'))return fail('Use the website form.',415)
 let x;try{x=await req.json()}catch{return fail('Invalid input')}
 if(!x||typeof x!=='object')return fail('Invalid input')
 if(path==='/api/admin'){
 const expected=Buffer.from('Bearer '+env.ADMIN_TOKEN),header=Buffer.from(req.headers.get('authorization')||'')
 if(!env.ADMIN_TOKEN||env.ADMIN_TOKEN.length<32||header.length!==expected.length||!timingSafeEqual(header,expected))return fail('Access denied',403)
 if(x.action==='save'){
 if(!text(x.title,110)||!text(x.place,180)||!Number.isFinite(Date.parse(x.starts)))return fail('Add an event name, date and location.')
 if(x.id&&!sql('SELECT 1 FROM events WHERE id=?').get(x.id))return fail('Unknown event')
 sql('INSERT INTO events VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title,starts=excluded.starts,place=excluded.place,conference=excluded.conference,published=excluded.published').run(x.id||token(),x.title,new Date(x.starts).toISOString(),x.place,+!!x.conference,+!!x.published)
 }
 if(x.action==='retry')sql('UPDATE outbox SET attempts=0,retry=0 WHERE attempts>=8').run()
 return json({events:sql('SELECT * FROM events ORDER BY starts').all(),requests:sql('SELECT * FROM requests ORDER BY id DESC LIMIT 500').all(),subscribers:sql('SELECT email,confirmed FROM newsletter WHERE confirmed IS NOT NULL').all(),stats:sql('SELECT * FROM stats ORDER BY day DESC LIMIT 500').all(),pending:sql('SELECT COUNT(*) AS n FROM outbox').get().n,mailReady})
 }
 if(path==='/api/metric'){
 if(!limited('view'+ip,600)&&x.action==='view'&&['home','about','programs','events','involved','leadership','impactpage','community','empowered'].includes(x.page))count('view.'+x.page)
 return json({})
 }
 if(path!=='/api/submit')return fail('Not found',404)
 if(limited(ip,30))return fail('Please try again later.',429)
 if(!emailOk(x.email))return fail('Enter a valid email address.')
 const email=x.email.trim().toLowerCase()
 if(x.kind==='newsletter'){
 if(!mailReady)return fail('Subscriptions are currently unavailable. Contact info@danielsenterprise.ca.',503)
 const old=sql('SELECT * FROM newsletter WHERE email=?').get(email)
 if(!old||(!old.confirmed&&Date.parse(old.requested)<Date.now()-300000)){
 const code=token()
 sql('INSERT OR REPLACE INTO newsletter VALUES(?,?,?,?,NULL)').run(email,code,token(),iso())
 queue(email,'Confirm your subscription','Confirm your Daniel’s Enterprise updates within 24 hours. '+origin+'/confirm?code='+code+'\nIf you did not request updates, ignore this message.')
 count('signup')
 }
 return json({message:'If confirmation is needed, look for an email with the next step.'})
 }
 if(!['contact','registration','interest','program','speaker','sponsor','exhibit','volunteer'].includes(x.kind)||!text(x.person,100)||!text(x.subject,120)||!text(x.body||'optional',2500)||!text(x.extra||'optional',150))return fail('Complete all required fields.')
 if(!['registration','interest'].includes(x.kind)&&!text(x.body,2500))return fail('Please add a message.')
 if(['sponsor','exhibit'].includes(x.kind)&&!text(x.extra,150))return fail('Please enter the organization.')
 let eventId='',subject=x.subject
 if(x.kind==='registration'){
 const event=sql('SELECT * FROM events WHERE id=? AND published=1 AND starts>?').get(String(x.eventId),iso())
 if(!event)return fail('This event is unavailable. Refresh the calendar.',409)
 eventId=event.id;subject=event.title
 }
 const saved=sql('INSERT OR IGNORE INTO requests(created,kind,person,email,subject,extra,body,eventId) VALUES(?,?,?,?,?,?,?,?)').run(iso(),x.kind,x.person,email,subject,x.extra||'',x.body||'',eventId)
 if(saved.changes){
 count('submit.'+x.kind)
 queue(env.TEAM_EMAIL||'info@danielsenterprise.ca','New website request','Open the private dashboard to review request '+saved.lastInsertRowid+' at '+origin+'/admin')
 if(eventId)queue(email,'Event registration received','Your registration for '+subject+' has been recorded. Contact info@danielsenterprise.ca with questions.')
 }
 return json({message:eventId?'Registration recorded. Please contact us if your plans change.':'Thanks. Our team received your request.'})
 }
 return {handle,flush,close:()=>db.close()}
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const site=app(),port=Number(process.env.PORT||3000)
 setInterval(site.flush,15000).unref()
 createServer(async(req,res)=>{
 try{
 let bytes=0,parts=[];for await(const part of req){bytes+=part.length;if(bytes>24000){res.writeHead(413);res.end();return}parts.push(part)}
 const request=new Request(new URL(req.url,'http://localhost'),{method:req.method,headers:req.headers,body:bytes?Buffer.concat(parts):undefined})
 const ip=process.env.TRUST_PROXY==='1'?String(req.headers['x-real-ip']||req.socket.remoteAddress):req.socket.remoteAddress
 const r=await site.handle(request,ip)
 const headers={'cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff','x-frame-options':'DENY',...Object.fromEntries(r.headers)}
 let b=Buffer.from(await r.arrayBuffer())
 if(b.length>1000&&!headers['content-type'].startsWith('image')&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){b=gzipSync(b);headers['content-encoding']='gzip';headers.vary='Accept-Encoding'}
 res.writeHead(r.status,headers);res.end(req.method==='HEAD'?undefined:b)
 }catch{res.writeHead(500);res.end('Request failed')}
 }).listen(port,process.env.HOST||'127.0.0.1')
}
