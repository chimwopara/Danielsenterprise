
(()=>{
const socialMarks={"Instagram":"<svg class=\"brandIcon\" xmlns=\"http://www.w3.org/2000/svg\" focusable=\"false\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"0.6\" fill=\"currentColor\"></circle></svg>","YouTube":"<svg class=\"brandIcon\" xmlns=\"http://www.w3.org/2000/svg\" focusable=\"false\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2z\"></path></svg>","LinkedIn":"<svg class=\"brandIcon\" xmlns=\"http://www.w3.org/2000/svg\" focusable=\"false\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.86V21h-4z\"></path></svg>"},controlMarks={"play":"<svg class=\"symbol s-play\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v16l14-8Z\"/></svg>","pause":"<svg class=\"symbol s-pause\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5v14m8-14v14\"/></svg>","plus":"<svg class=\"symbol s-plus\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14m-7-7v14\"/></svg>","arrow":"<svg class=\"symbol s-arrow\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></svg>"};
const assets={"22.jpg":document.querySelector('[data-source="22.jpg"]').src,"23.jpg":document.querySelector('[data-source="23.jpg"]').src,"24.jpg":document.querySelector('[data-source="24.jpg"]').src,"25.jpg":document.querySelector('[data-source="25.jpg"]').src,"26.jpg":document.querySelector('[data-source="26.jpg"]').src,"27.jpg":document.querySelector('[data-source="27.jpg"]').src,"30.jpg":document.querySelector('[data-source="30.jpg"]').src,"31.jpg":document.querySelector('[data-source="31.jpg"]').src,"32.jpg":document.querySelector('[data-source="32.jpg"]').src,"33.jpg":document.querySelector('[data-source="33.jpg"]').src,"1.jpg":document.querySelector('[data-source="1.jpg"]').src,"10.jpg":document.querySelector('[data-source="10.jpg"]').src,"11.jpg":document.querySelector('[data-source="11.jpg"]').src,"12.jpg":document.querySelector('[data-source="12.jpg"]').src,"13.jpg":document.querySelector('[data-source="13.jpg"]').src,"14.jpg":document.querySelector('[data-source="14.jpg"]').src,"15.jpg":"8b19d116dab3ad.jpeg","2.jpg":document.querySelector('[data-source="2.jpg"]').src,"3.jpg":document.querySelector('[data-source="3.jpg"]').src,"4.jpg":document.querySelector('[data-source="4.jpg"]').src,"5.jpg":document.querySelector('[data-source="5.jpg"]').src,"6.jpg":document.querySelector('[data-source="6.jpg"]').src,"7.jpg":document.querySelector('[data-source="7.jpg"]').src,"8.jpg":document.querySelector('[data-source="8.jpg"]').src,"9.jpg":document.querySelector('[data-source="9.jpg"]').src};

const slide=document.getElementById('slide'),count=document.getElementById('count'),training=document.getElementById('training'),signup=document.getElementById('signup'),notice=document.getElementById('notice');
const photos=[[1,'Speakers on stage at EMPOWERED'],[10,'Conference speakers'],[12,'Certificate presentation'],[14,'Celebrating at EMPOWERED'],[15,'Conference podium']]
let index=0
function step(n){index=(index+n+5)%5;slide.src=assets[photos[index][0]+'.jpg'];slide.alt=photos[index][1];count.textContent=(index+1)+' / 5'}
document.querySelectorAll('#learn details').forEach((e,i)=>e.ontoggle=()=>{if(e.open){training.src=assets[[2,3,5][i]+'.jpg'];training.alt=['Speaker at the podium','A mentoring conversation','Young person on stage'][i]}})
const frameBox=document.querySelector('.frames'),counter=document.getElementById('position'),motion=document.getElementById('motion'),pref=matchMedia('(prefers-reduced-motion: reduce)')
const frames=[[3,'50% 35%'],[6,'50% 30%'],[11,'50% 42%'],[5,'50% 46%']].map(([key,focus],i)=>{
 const photo=i===0?frameBox.firstElementChild:new Image();photo.alt='';photo.src=assets[key+'.jpg'];photo.style.objectPosition=focus;photo.classList.toggle('active',i===0);if(i)frameBox.append(photo);return photo
})
let current=0,paused=pref.matches,timer,visible=true
function showPhoto(delta){current=(current+delta+frames.length)%frames.length;frames.forEach((el,i)=>el.classList.toggle('active',i===current));counter.textContent=(current+1)+' / '+frames.length}
function sync(){clearInterval(timer);motion.innerHTML=paused?controlMarks.play:controlMarks.pause;motion.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');if(!paused&&visible&&!document.hidden)timer=setInterval(()=>showPhoto(1),6500)}
function choose(delta){paused=true;showPhoto(delta);sync()}
document.getElementById('previous').onclick=()=>choose(-1)
document.getElementById('next').onclick=()=>choose(1)
motion.onclick=()=>{paused=!paused;sync()}
pref.addEventListener?.('change',()=>{paused=pref.matches;sync()})
document.addEventListener('visibilitychange',sync)
const hero=document.querySelector('.hero'),dock={}
if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;dock.hidden=entry.boundingClientRect.bottom<innerHeight*.8;sync()},{threshold:[0,.25,.5,.75,1]}).observe(hero)
sync()

const pages={"home":["Home",3,"Equipping You to Dominate in the Marketplace","",[["home","Homepage"],["impact","At a glance"],["subscribe","Newsletter"]]],"about":["Our Story",30,"Building a platform for empowerment.","Our work began in Edmonton in 2013 with a belief that faith and excellence belong together in the workplace.",[["beginnings","Our beginnings"],["mission","Mission & vision"],["values","Our values"]]],"leadership":["Leadership",1,"Experience that guides. People who care.","Meet the people who lead Daniel’s Enterprise and its board.",[["bod","Bod Idris"],["george","George Ogunbande"],["oyin","Oyindamola Ogunbande"],["alex","Dr. Alex Onojeghuo"]]],"programs":["Programs",31,"Practical training for marketplace success.","Choose a program based on the work you do today or the work you want to do next.",[["business","Business"],["trades","Skilled trades"],["youth","Youth mentorship"]]],"events":["Events",10,"Learn, connect, and grow together.","Explore workshops, gatherings and leadership events across Edmonton.",[["upcoming","Upcoming events"],["regular","Regular programming"],["archive","Past events"]]],"empowered":["EMPOWERED",5,"EMPOWERED","Business & Leadership Conference · Edmonton, Alberta",[["conference","The conference"],["editions","Past editions"],["notify","Get notified"]]],"community":["Community",11,"Where purpose meets community.","Meet people who share your interests, find a mentor or volunteer at our next gathering.",[["moments","Photo gallery"],["participate","Get involved"],["follow","Social channels"]]],"impactpage":["Our Impact",14,"People. Purpose. Progress.","Behind every number is someone taking their next step, launching a business, earning a certification or discovering what they’re made for.",[["numbers","Our reach"],["voices","Participant stories"],["milestones","Milestones"]]],"involved":["Get Involved",13,"Your next step starts with a conversation.","Ask about a program, offer your time or discuss a partnership with our team in Edmonton.",[["message","Contact us"],["ways","Volunteer or partner"],["subscribe","Get updates"]]]};
const one=s=>document.querySelector(s),many=s=>Array.from(document.querySelectorAll(s))
const routesMap={"home":"index","about":"about","leadership":"leadership","programs":"programs","events":"events","empowered":"empowered","community":"community","impactpage":"impact","involved":"contact"}
const head=one('.deHead'),compose=one('#compose'),announce=one('.announce'),previewMode=!document.documentElement.hasAttribute('data-hosted')
let pageKey='home'
const startHash=()=> '#'+(Object.keys(routesMap).find(k=>routesMap[k]+'.html'===location.pathname.split('/').pop())||'home')
function address(dest){
 if(previewMode||dest==='#subscribe')return dest
 const owner=document.getElementById(dest.slice(1))?.closest('[data-page]')?.dataset.page
 return owner?routesMap[owner]+'.html'+(dest==='#'+owner?'':dest):dest
}
const atTopCheck=k=>!k||k==='home'||k===pageKey
function resetPill(){head.classList.toggle('reveal',window.scrollY>Math.min(135,window.innerHeight*.17))}
function shut(){for(const el of head.querySelectorAll('details'))el.open=false}
window.addEventListener('scroll',resetPill,{passive:true})
window.addEventListener('resize',resetPill)
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const el=head.querySelector('details[open] summary');shut();el?.focus()}})
document.addEventListener('click',e=>{for(const el of head.querySelectorAll('details'))if(!el.contains(e.target)||e.target.closest('a'))el.open=false})
head.addEventListener('focusout',e=>{if(e.relatedTarget&&!head.contains(e.relatedTarget))shut()})
announce.querySelector('button').onclick=()=>{announce.hidden=true;document.documentElement.style.setProperty('--strip','0px')}
one('.socialFloat button').onclick=()=>one('.socialFloat').hidden=true
if(window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--strip',announce.offsetHeight+'px')).observe(announce)
function track(action,page){if(!previewMode&&navigator.doNotTrack!=='1')fetch('/api/metric',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,page}),keepalive:true}).catch(()=>{})}
const types={program:['Program application','What would you like to learn?','Submit application'],sponsor:['Sponsorship application','How would you like to support the conference?','Apply to sponsor','Organization'],exhibit:['Exhibitor application','What would you like to exhibit?','Apply to exhibit','Business name'],registration:['Event registration','Accessibility needs or questions (optional)','Register'],speaker:['Speaker application','Describe your proposed session.','Submit proposal'],contact:['Contact our team','How can we help?','Send message'],interest:['Get notified','Questions or comments (optional)','Request updates'],volunteer:['Volunteer application','How would you like to help?','Apply to volunteer']}
function configure(topic='General enquiry',event='',kind){
 kind=kind||(/sponsor/i.test(topic)?'sponsor':/exhibit/i.test(topic)?'exhibit':/speak/i.test(topic)?'speaker':/volunteer/i.test(topic)?'volunteer':/updates/i.test(topic)?'interest':many('#programs .entry h3').some(n=>n.textContent===topic)?'program':'contact')
 const [title,prompt,label,extra]=types[kind]||types.contact
 const field=n=>compose.querySelector('[name='+n+']')
 if(field('subject').value!==topic){field('body').value='';field('extra').value=''}
 field('kind').value=kind;field('eventId').value=event;field('subject').value=topic;field('subject').readOnly=kind!=='contact'
 one('#formTitle').textContent=title;one('#bodyLabel').textContent=prompt;one('#extra').hidden=!extra;field('extra').required=!!extra;one('#extra span').textContent=extra||''
 field('body').required=!['interest','registration'].includes(kind)
 compose.querySelector('button[type=submit]').textContent=(previewMode?'Preview · ':'')+label
 compose.querySelector('[role=status]').textContent=''
}
function initForms(){
 configure()
 for(const form of [compose,signup]){
 const output=form.querySelector('[role=status]'),button=form.querySelector('button[type=submit]')
 if(previewMode){const note=document.createElement('p');note.className='fine';note.textContent='Preview only. Nothing is sent or saved.';form.prepend(note);if(form===signup)button.textContent='Test subscription'}
 form.onsubmit=async e=>{
 e.preventDefault()
 if(previewMode){output.textContent='Preview complete. No information was sent or stored.';return}
 button.disabled=true;output.textContent='Submitting…'
 try{const data=Object.fromEntries(new FormData(form));const res=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const result=await res.json();if(res.ok){form.reset();if(form===compose)configure()}output.textContent=result.message
 }catch{output.textContent='We could not confirm submission. Contact info@danielsenterprise.ca.'}
 finally{button.disabled=false}
 }
 }
 if(previewMode)return
 fetch('/api/events').then(r=>r.json()).then(items=>{
 for(const event of items){
 const row=document.createElement('div');row.className='calendarItem'
 const heading=document.createElement('h3');heading.textContent=event.title
 const text=document.createElement('p');text.textContent=new Date(event.starts).toLocaleString('en-CA',{dateStyle:'full',timeStyle:'short',timeZone:'America/Edmonton'})+' · Edmonton time · '+event.place
 const register=document.createElement('a');register.href='#message';register.className='btn';register.textContent='Register';register.dataset.event=event.id;register.dataset.kind='registration';register.dataset.topic=event.title
 row.append(heading,text,register);one('#dates').append(row);one('#noDates').hidden=true
 if(event.conference){one('#awaitDate').hidden=true;const copy=row.cloneNode(true);one('#conferenceDates').append(copy);countdown(copy,event.starts);countdown(row,event.starts)}
 }
 }).catch(()=>{one('#noDates h3').textContent='Calendar temporarily unavailable'})
}
function setupFinder(){
 const groups=['Business and leadership','Skilled trades','Youth programs · ages 16–24']
 const goals=[['Start a business','Lead a team','Discuss books with peers'],['Prepare for certification','Practise trade skills','Bid for work and manage contracts'],['Meet a mentor','Join a youth group','Develop leadership skills']]
 const entries=many('#programs .entry').filter(el=>el.querySelector('a[data-topic]'))
 const options=one('#options'),phase=one('#phase'),title=one('#promptTitle'),restart=one('#restartPath')
 function show(area=-1,choice=-1,focus=true){
 options.textContent='';options.classList.toggle('result',choice>=0);restart.hidden=area<0
 phase.textContent=choice>=0?'Your recommendation':'Program finder · '+(area<0?1:2)+' of 2'
 if(choice>=0){
 const entry=entries[area*3+choice]
 title.textContent=entry.querySelector('h3').textContent
 const card=document.createElement('div');card.className='pathPanel'
 const why=document.createElement('b');why.textContent=goals[area][choice]+' · '+entry.querySelector('b').textContent
 const apply=entry.querySelector('a[data-topic]').cloneNode(true);apply.className='pathLink'
 card.append(why,entry.querySelector('p').cloneNode(true),apply);options.append(card)
 }else{
 title.textContent=area<0?'Which area interests you?':'What would you like to do?'
 const list=area<0?groups:goals[area]
 list.forEach((label,i)=>{let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>area<0?show(i):show(area,i);options.append(b)})
 }
 if(focus){title.focus({preventScroll:true});title.scrollIntoView({block:'nearest'})}
 }
 restart.onclick=()=>show();show(-1,-1,false)
}
setupFinder()
function countdown(row,starts){
 const timer=document.createElement('strong');timer.setAttribute('role','timer');row.prepend(timer)
 let task
 function tick(){
 const left=Math.ceil((Date.parse(starts)-Date.now())/60000)
 if(!(left>0)){clearInterval(task);timer.textContent='Registration closed';row.querySelector('a').remove();return}
 timer.textContent=Math.floor(left/1440)+'d '+Math.floor(left%1440/60)+'h '+left%60+'m until EMPOWERED'
 }
 task=setInterval(tick,30000);tick()
}
const rails=many('.pageRail').map(nav=>({
 nav,owner:nav.closest('[data-page]'),keys:manyRail(nav),menu:nav.querySelector('details'),label:nav.querySelector('summary span')
}))
function manyRail(nav){return Array.from(nav.querySelectorAll('.railWide a'),a=>[document.getElementById(a.dataset.jump),a.textContent])}
function markRail(){
 for(const item of rails){
 const {nav,owner,keys,menu,label}=item
 if(!owner.classList.contains('showPage')){menu.open=false;continue}
 const edge=nav.getBoundingClientRect().bottom+44
 let key=owner.id,text='Sections'
 for(const [target,title] of keys)if(target.getBoundingClientRect().top<=edge){key=target.id;text=title}
 if(nav.dataset.active===key)return
 nav.dataset.active=key
 label.textContent=text
 menu.querySelector('summary').setAttribute('aria-label',text==='Sections'?'Choose a section':text+' · Choose a section')
 for(const link of nav.querySelectorAll('[data-jump]')){
 if(link.dataset.jump===key)link.setAttribute('aria-current','location')
 else link.removeAttribute('aria-current')
 }
 }
}
window.addEventListener('scroll',markRail,{passive:true})
window.addEventListener('resize',markRail)
window.addEventListener('load',markRail)
document.addEventListener('click',e=>{
 for(const {menu} of rails)if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false
})
for(const {menu} of rails){
 menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}})
 menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false})
}
for(const {nav,menu} of rails)menu.addEventListener('toggle',()=>{
 if(menu.open&&nav.getBoundingClientRect().bottom+260>window.innerHeight)nav.scrollIntoView({block:'start',behavior:'instant'})
})
for(const btn of many('[data-notice]'))btn.onclick=()=>{
 const dialog=document.getElementById(btn.dataset.notice)
 dialog.showModal();dialog.scrollTop=0
}
for(const btn of many('.exitPolicy'))btn.onclick=()=>btn.closest('dialog').close()
const upButton=one('#toTop')
function toggleUp(){upButton.hidden=window.scrollY<520}
window.addEventListener('scroll',toggleUp,{passive:true})
toggleUp()
upButton.onclick=()=>{
 const dest='#'+pageKey
 try{history.pushState(null,'',address(dest))}catch{}
 route(dest)
}

const photoCaptions={1:'EMPOWERED speakers',3:'Mentoring conversation',5:'Young person on the conference stage',6:'Conference speaker',10:'On stage at EMPOWERED',11:'Attendees at a community event',12:'Certificate presentation',13:'Sharing a story',14:'Celebration on stage',30:'Networking at an event',31:'Two attendees talking',32:'Speaker at the podium',33:'Presenter addressing the room'}
for(const b of many('[data-open]')){
 const img=b.querySelector('img')
 if(!img.alt)img.alt=photoCaptions[b.dataset.open]||'Community photo'
 b.setAttribute('aria-label','Enlarge '+img.alt)
 b.onclick=()=>{const large=viewer.querySelector('img');large.src=img.src;large.alt=img.alt;viewer.showModal()}
}
function route(hash=location.hash||startHash()){
 shut()
 const key=hash.slice(1)
 const missingPage=one('#missingPage')
 if(missingPage&&key&&!document.getElementById(key)){if(!missingPage.open)missingPage.showModal();return}
 if(missingPage?.open)missingPage.close()
 const target=document.getElementById(key||'home')||hero
 const inside=target.closest('[data-page]')
 if(inside)pageKey=inside.dataset.page
 const active=one('[data-page="'+pageKey+'"]')
 for(const area of many('[data-page]'))area.classList.toggle('showPage',area===active);document.documentElement.classList.add('routed'); document.documentElement.removeAttribute('data-start')
 for(const img of active.querySelectorAll('img[data-photo]'))if(!img.hasAttribute('src'))img.src=assets[img.dataset.photo+'.jpg']
 document.title=pages[pageKey][0]+' | Daniel’s Enterprise';track('view',pageKey)
 for(const a of many('.deHead a[href]')){
 if((a.dataset.route||a.getAttribute('href'))==='#'+pageKey)a.setAttribute('aria-current','page')
 else a.removeAttribute('aria-current')
 }
 const atTop=atTopCheck(key)
 visible=pageKey==='home';dock.hidden=!visible;sync()
 resetPill();markRail()
 if(atTop)window.scrollTo(0,0)
 else target.scrollIntoView({block:'start'})
 if(key){const focus=atTop?active.querySelector('h1'):target;focus.tabIndex=-1;focus.focus({preventScroll:true})}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"],.pageRail a[data-route]')
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 if(a.closest('dialog')?.open)a.closest('dialog').close()
 shut()
 const dest=a.dataset.route||a.getAttribute('href')
 if(!document.getElementById(dest.slice(1)))return
 if(dest==='#message')configure(a.dataset.topic,a.dataset.event,a.dataset.kind)
 const menu=document.querySelector('.plainMenu');if(menu)menu.open=false
 e.preventDefault()
 if(location.hash!==dest){try{history.pushState(null,'',address(dest))}catch{try{location.hash=dest}catch{}}}
 route(dest)
})
function addSwipe(node,move){
 let start=null
 node.addEventListener('touchstart',ev=>{
 start=ev.touches.length===1&&!ev.target.closest('a,button,input,summary')?ev.touches[0]:null
 },{passive:true})
 node.addEventListener('touchcancel',()=>{start=null},{passive:true})
 node.addEventListener('touchend',ev=>{
 if(!start||!ev.changedTouches.length)return
 const end=ev.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
 start=null
 if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.65)move(dx<0?1:-1)
 },{passive:true})
}
addSwipe(hero,choose)
addSwipe(one('.slides'),step)
const headerHeight=()=>document.documentElement.style.setProperty('--sticky',Math.ceil(head.getBoundingClientRect().height)+'px')
if(window.ResizeObserver)new ResizeObserver(headerHeight).observe(head)
headerHeight()

window.addEventListener('hashchange',()=>route());window.addEventListener('popstate',()=>route())
window.addEventListener('load',resetPill);
route();initForms()

})();