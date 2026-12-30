import {app} from './server.mjs'
import assert from 'node:assert/strict'
const origin='https://example.org',admin='a'.repeat(48),inbox=[]
const site=app({DB_FILE:':memory:',PUBLIC_ORIGIN:origin,ADMIN_TOKEN:admin,FROM_EMAIL:'from@example.org',BREVO_API_KEY:'fake',TEAM_EMAIL:'team@example.org'},async m=>inbox.push(m))
async function call(path,body,status=200,auth=true){
const r=await site.handle(new Request(origin+path,{method:body?'POST':'GET',headers:{origin,'content-type':'application/json',authorization:auth?'Bearer '+admin:''},body:body?JSON.stringify(body):undefined}))
assert.equal(r.status,status,path)
return r.headers.get('content-type').includes('json')?r.json():r.text()
}
const details={email:'test@example.org',person:'Test',body:'A sample question',subject:'Test subject',extra:'Test business'}
await call('/api/admin',{},403,false)
const item={action:'save',title:'Test only',place:'Edmonton',starts:new Date(Date.now()+86400000).toISOString(),conference:true,published:false}
const id=(await call('/api/admin',item)).events[0].id
assert.equal((await call('/api/events')).length,0)
await call('/api/admin',{...item,id,published:true})
assert.equal((await call('/api/events'))[0].id,id)
for(const kind of ['registration','registration','program','sponsor','exhibit','interest','volunteer','contact','speaker'])await call('/api/submit',{...details,kind,eventId:id})
await call('/api/submit',{...details,kind:'program',email:'invalid'},400)
await call('/api/admin',{...item,id})
await call('/api/submit',{...details,kind:'registration',eventId:id},409)
await call('/api/metric',{action:'view',page:'events'})
await call('/api/submit',{email:details.email,kind:'newsletter'})
await site.flush()
let report=await call('/api/admin',{})
assert.equal(report.requests.length,8);assert.equal(report.subscribers.length,0);assert.equal(report.pending,0);assert(report.stats.find(x=>x.metric==='view.events'))
let code=inbox.at(-1).textContent.match(/\/confirm\?code=\w+/)[0]
await call(code);assert.equal((await call('/api/admin',{})).subscribers.length,0)
await call(code,{});await call(code,{},400);await site.flush()
assert.equal((await call('/api/admin',{})).subscribers.length,1)
await call(inbox.at(-1).textContent.match(/\/unsubscribe\?code=\w+/)[0],{})
assert.equal((await call('/api/admin',{})).subscribers.length,0)
for(const n of ['index','about','contact','impact','community','leadership','events','programs','empowered']){
const s=await call('/'+n+'.html')
assert(s.includes('data-hosted')&&s.includes('rel=canonical')&&s.includes('name=description'))
}
const missing=await call('/old/missing-page',undefined,404)
assert(missing.includes('EMPOWERED')&&missing.includes('href="/"'))
const guide=await site.handle(new Request(origin+'/empowered-sponsorship.pdf'))
assert.equal(guide.headers.get('content-type'),'application/pdf')
assert.equal(Buffer.from(await guide.arrayBuffer()).subarray(0,5).toString(),'%PDF-')
site.close()
console.log('All service checks passed with an in-memory database and simulated mail.')
