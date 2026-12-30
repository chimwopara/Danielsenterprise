const routesMap=ROUTES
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
