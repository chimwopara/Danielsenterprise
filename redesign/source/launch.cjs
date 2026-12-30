const fs=require('fs'),crypto=require('crypto'),read=f=>fs.readFileSync(f,'utf8'),write=(f,s)=>fs.writeFileSync(f,s)
let [h,j]=read('v10.html').replace(/\{\{asset:([a-f0-9]+\.(?:jpeg|png))\}\}/g,(_,file)=>fs.readFileSync('../public/'+file).toString('base64')).split('<script>')
const pages=JSON.parse(j.split('const pages=')[1].split(';\n')[0])
const paths={home:'index',about:'about',leadership:'leadership',programs:'programs',events:'events',empowered:'empowered',community:'community',impactpage:'impact',involved:'contact'}
const old=h.split('<div class=sitehead>')[1].split('<main>')[0],logo=old.match(/<img class=logo .*?>/)[0],net=old.match(/<div class="networks">.*?<\/div>/)[0]
const link=k=>'<a href="#'+k+'">'+pages[k][0]+'</a>'
const menu=(title,keys)=>'<details class=drop><summary>'+title+'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></summary><div>'+keys.map(link).join('')+'</div></details>'
const header=`<a class=skip href="#main">Skip to content</a><div class=announce><span>EMPOWERED <span>Business & Leadership Conference</span></span><a href="#empowered">Explore event</a><a href="#impactpage">Our impact</a><button aria-label="Close announcement">×</button></div>
<header class=deHead><a class=identity href="#home" aria-label="Daniel’s Enterprise home">${logo}</a>
<nav class=capsule aria-label="Primary">${menu('About',['about','leadership','community'])}<details class=drop><summary>4 Stages <span>⌄</span></summary><div><a href="#gather">01 Gather</a><a href="#connect">02 Connect</a><a href="#learn">03 Learn</a><a href="#stories">04 Share</a></div></details>${link('events')}${link('impactpage')}<a href="#message">Contact</a><a class=thin href="#empowered">EMPOWERED</a><a class=joinUs href="#programs">Find a program</a></nav>
<a class=mobileCta href="#programs">Find a program</a><details class=drawer><summary aria-label="Menu"><i></i><i></i><i></i></summary><nav aria-label="All pages">${Object.keys(pages).map(link).join('')}<a href="#path">4 Stages</a><a href="#message">Contact</a>${net}</nav></details></header>
<aside class=socialFloat><a href="#subscribe">Subscribe</a>${net}<button aria-label="Close social links">×</button></aside>`
h=h.replace(/<div class="bar navy">.*?<main>/s,()=>header+'<main id=main tabindex="-1">')
.replace(/<dialog id=navigation.*?<\/dialog>/s,'').replace(/<aside class="dock dark">.*?<\/aside>/s,'')
.replace(/<dialog id=contact.*?<\/dialog>/s,'')
.replace('<div class=actions><a class=btn href="#programs">','<div class=actions><a class=btn href="#programs">')
.replace(/<form id=compose.*?<\/form>/s,`<form id=compose method=post action="/api/submit">
<h3 id=formTitle>Contact our team</h3><label>Your name<input required maxlength=100 name=person autocomplete=name></label><label>Email address<input required type=email maxlength=200 name=email autocomplete=email></label>
<label>Subject<input name=subject required maxlength=120 value="General enquiry"></label>
<label id=extra hidden><span>Organization</span><input name=extra maxlength=150></label>
<label><span id=bodyLabel>How can we help?</span><textarea name=body rows=4 maxlength=2500 required></textarea></label>
<input type=hidden name=kind value=contact><input type=hidden name=eventId>
<p class=fine>We’ll use your details to respond to this request. Please leave out sensitive information.</p>
<button class=btn type=submit>Send message</button><p role=status></p></form>`)
.replace(/<form class=actions id=signup.*?<\/form>.*?<p id=notice.*?<\/p>/s,`<p class=fine>Subscribe to Daniel’s Enterprise news and event emails. Confirm by email and unsubscribe at any time.</p><form class=actions id=signup method=post action="/api/submit"><input type=hidden name=kind value=newsletter><input type=email name=email required maxlength=200 autocomplete=email aria-label="Email address" placeholder="Email address"><button class=btn type=submit>Subscribe</button><p role=status></p></form>`)
.replace('id="upcoming"><h2>Upcoming events</h2><div class=pair><div>','id="upcoming"><h2>Upcoming events</h2><div id=dates></div><div class=pair><div id=noDates>')
.replace('id="notify"><h2>The next edition</h2>','id="notify"><h2>The next edition</h2><div id=conferenceDates></div>')
.replace('Dates are coming soon. Choose how','Choose how')
.replace('Dates for the next conference are coming soon.','See the conference page for dates and registration.')
.replace('id="numbers"><h2>Our reach</h2>','id="numbers"><h2>Our reach</h2><p>Figures reported by Daniel’s Enterprise. The summary includes the source and the limits of these figures.</p><a class="btn report" href="impact-summary.html" download="Daniels-Enterprise-Impact.html">Download impact summary</a>')
.replaceAll('Register interest','Apply for this program')
.replaceAll('href="#message" data-topic="EMPOWERED · Attend"','href="#message" data-topic="EMPOWERED · Attendance updates"')
.replaceAll('>Attend</span>','>Join interest list</span>')
.replace(/<a class=btn href="mailto:info@danielsenterprise.ca\?subject=My[^"]+"/,'<a class=btn href="#message" data-topic="Share my story"')
.replace(/<a href="mailto:info@danielsenterprise.ca\?subject=Community[^"]+"/,'<a href="#message" data-topic="Community partnerships"')
.replace('</style>',()=>read('launch.css')+'</style>')
h=require('./extras.cjs')(h,JSON.parse(read('approved.json')))
h=require('./sections.cjs')(h)
const profileLink=h.match(/<a href="https:\/\/bodidris\.org\/" class=lineLink>.*?<\/a>/s)[0]
const georgeEnd=h.indexOf('</div></section>',h.indexOf('id="george"'))
h=h.slice(0,georgeEnd)+profileLink.replaceAll('bodidris.org','georgeogunbande.com')+h.slice(georgeEnd)
const report='<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Daniel’s Enterprise | Impact summary</title><style>body{font:18px/1.6 system-ui;color:#102F3D;max-width:740px;margin:5vh auto;padding:5%}h1{border-top:8px solid #ffce19;padding-top:24px}li{margin:.6em 0}a{color:inherit}</style><h1>Daniel’s Enterprise</h1><h2>Community impact in Edmonton</h2><p>Published figures reviewed December 30, 2026</p><ul><li>500+ lives impacted</li><li>30+ programs delivered</li><li>5+ community partners</li><li>10+ years of service</li></ul><h2>Selected milestones</h2><p>Daniel’s Enterprise began in 2013. Activities include the 2014 seminar on work and money, Take Charge in 2015, EMPOWERED in 2021 and 2022, and the February 2026 Business Breakfast.</p><h2>How to read the figures</h2><p>The figures are cumulative claims published by the organization. The original page does not specify a measurement period, participant counting method or independent audit. These figures should not be read as annual results or unique participant totals.</p><p>Sources • <a href="https://danielsenterprise.ca/impact.html">Our Impact</a> and <a href="https://danielsenterprise.ca/events.html">Events</a></p></html>'
write('../public/impact-summary.html',report)
j=j.replace(/const navigationPanel=.*?const photos=/s,'const photos=')
.replace(/signup.onsubmit=.*?const frameBox=/s,'const frameBox=')
.replace("dock=document.querySelector('.dock')","dock={}")
.replace(/const tabs=one.*?const photoCaptions=/s,()=>read('launch.js')+'\nconst photoCaptions=')
.replace(/const compose=one.*?function route\(hash=location.hash\)/s,'function route(hash=location.hash||startHash())')
.replace("if(a.getAttribute('href')==='#'+pageKey)","if(a.getAttribute('href')==='#'+pageKey)")
.replace('.tabs a,.sitehead .join,#navigation nav a','.deHead a[href]')
.replace("document.title=pages[pageKey][0]+' | Daniel’s Enterprise'","document.title=pages[pageKey][0]+' | Daniel’s Enterprise';if(atTopCheck(key))track('view',pageKey)")
.replace("if(dest==='#message')compose.querySelector('[name=subject]').value=a.dataset.topic||'General enquiry'","if(dest==='#message')configure(a.dataset.topic,a.dataset.event,a.dataset.kind)")
.replace("history.pushState(null,'',dest)","history.pushState(null,'',address(dest))")
.replace(/const menuToggle=one.*?const headerHeight=/s,'const headerHeight=')
.replace("if(typeof navigationPanel.showModal==='function')document.documentElement.classList.add('hasDialog')",'')
.replace("window.addEventListener('load',resetPill)","window.addEventListener('load',resetPill)")
.replace("const key=hash.slice(1)","const key=hash.slice(1)")
.replace("const atTop=!key||key==='home'||key===pageKey","const atTop=atTopCheck(key)")
.replace("document.documentElement.classList.add('routed')","document.documentElement.classList.add('routed'); document.documentElement.removeAttribute('data-start')")
.replace("const active=one(","const active=one(")
.replace('const head=one', 'const head=one')
.replace('const routesMap=ROUTES','const routesMap='+JSON.stringify(paths))
.replace("const dest=a.getAttribute('href')","const dest=a.getAttribute('href')")
.replace("const key=hash.slice(1)","const key=hash.slice(1)")
.replace("route()\n\n})();","route();initForms()\n\n})();")
j=j.replace(' resetPill()\n if(atTop)', ' resetPill();markRail()\n if(atTop)').replace('if(atTop)window.scrollTo(0,0)','if(atTop)window.scrollTo(0,0)').replace('head=one', 'head=one')
h=h.replace('id=main tabindex="-1"','id=main tabindex="-1"').replace('<div class="wrap dark"','<div class="wrap dark"')
j=j.replace("if(a.getAttribute('href')==='#'+pageKey)","if((a.dataset.route||a.getAttribute('href'))==='#'+pageKey)")
j=j.replace("if(atTopCheck(key))track('view',pageKey)","track('view',pageKey)")
j=j.replace('e.target.closest(\'a[href^="#"]\')','e.target.closest(\'a[href^="#"],.pageRail a[data-route]\')').replace("const dest=a.getAttribute('href')","const dest=a.dataset.route||a.getAttribute('href')")
h=require('./finish.cjs')(h)
const pdf=fs.readFileSync('../public/empowered-sponsorship.pdf').toString('base64')
const missing=read('../public/404.html').split('<main>')[1].split('</main>')[0].replace('<h1>','<h2>').replace('</h1>','</h2>').replace('href="/"','href="#home"').replace('href="/contact.html"','href="#involved"').replace(/href="\/(\w+)\.html"/g,'href="#$1"')
j=j.replace('const key=hash.slice(1)', `const key=hash.slice(1)
 const missingPage=one('#missingPage')
 if(missingPage&&key&&!document.getElementById(key)){if(!missingPage.open)missingPage.showModal();return}
 if(missingPage?.open)missingPage.close()`)
const preview=h.replace('</footer>','</footer><dialog class=policy id=missingPage aria-label="Page not found"><button type=button class=exitPolicy>Close ×</button><div style="padding-top:68px">'+missing+'</div></dialog>').replace('href="empowered-sponsorship.pdf"','href="data:application/pdf;base64,'+pdf+'"').replaceAll('method=post action="/api/submit"', 'method="dialog"').replace('href="impact-summary.html"', 'href="data:text/html;base64,'+Buffer.from(report).toString('base64')+'"')+'<script>'+j
new Function(j.split('</script>')[0])
write('v11.html',preview)
const dir='../public/'
let short=h.replace(/data:image\/(jpeg|png);base64,([\w+/=]+)/g,(_,ext,data)=>{let b=Buffer.from(data,'base64'),file=crypto.createHash('sha256').update(b).digest('hex').slice(0,14)+'.'+ext;write(dir+file,b);return file})
j=j.replace(/data:image\/(jpeg|png);base64,([\w+/=]+)/g,(_,ext,data)=>{let b=Buffer.from(data,'base64'),file=crypto.createHash('sha256').update(b).digest('hex').slice(0,14)+'.'+ext;write(dir+file,b);return file})
write(dir+'site.js',j.split('</script>')[0])
short=short.replace(/<style>(.*?)<\/style>/s,(_,css)=>{write(dir+'style.css',css);return '<link rel=stylesheet href="style.css">'})
for(let [k,path] of Object.entries(paths)){
 const [title,,headline,desc]=pages[k],slug=path+'.html'
 let description=desc||'Explore business training, skilled trades programs and youth mentoring in Edmonton with Daniel’s Enterprise.'
 const url='https://danielsenterprise.ca/'+(k==='home'?'':slug)
 let out=short.replace(/<title>.*?<\/title>/,'<title>'+title+' | Daniel’s Enterprise Edmonton</title><meta name=description content="'+description+'"><link rel=canonical href="'+url+'"><meta property="og:title" content="'+headline+'"><meta property="og:description" content="'+description+'"><meta property="og:url" content="'+url+'">')
 .replace('<html lang=en>','<html lang=en data-hosted data-start="'+k+'">')
 .replace(/href="#(home|about|events|leadership|programs|community|empowered|impactpage|involved)"/g,(_,p)=>'href="'+paths[p]+'.html" data-route="#'+p+'"')
 out=out.replace('<style>', '<style>').replace('</title>', '</title><style>html[data-start] main>[data-page]{display:none!important}html[data-start="'+k+'"] main>[data-page="'+k+'"]{display:block!important}</style>')
write(dir+slug,out+'<script src="site.js"></script></body></html>')
}
write(dir+'sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.values(paths).map(p=>'<url><loc>https://danielsenterprise.ca/'+(p==='index'?'':p+'.html')+'</loc></url>').join('')+'</urlset>')
write(dir+'robots.txt','User-agent: *\nDisallow: /admin\nDisallow: /api/\nSitemap: https://danielsenterprise.ca/sitemap.xml\n')
