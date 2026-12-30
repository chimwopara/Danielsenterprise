const menus={
 empowered:['EMPOWERED',{nextEdition:'Next event',conference:'The Conference',lineup:'Speakers',editions:'Past Editions',packages:'Sponsorship',notify:'Get Notified'}],
 programs:['Programs',{finder:'Program Finder',business:'Business',trades:'Skilled Trades',youth:'Youth',enrol:'How to Enrol'}],
 impactpage:['Our Impact',{numbers:'Our Reach',voices:'Participant Stories',milestones:'Milestones',impactgallery:'Gallery'}],
 events:['Events',{upcoming:'Upcoming Events',regular:'Regular Programs',archive:'Past Events',eventgallery:'Gallery'}]
}
module.exports=h=>{
 if(h.includes('id="films"'))menus.impactpage[1]={numbers:'Our Reach',voices:'Participant Stories',films:'Videos',milestones:'Milestones',impactgallery:'Gallery'}
 for(const [key,[name,sections]] of Object.entries(menus)){
 const end=h.indexOf('</header>',h.indexOf('id="'+key+'"'))+9
 const links=Object.entries(sections).map(([id,text])=>'<a href="#'+id+'" data-jump="'+id+'">'+text+'</a>').join('')
 const nav='<nav class="pageRail" aria-label="'+name+' sections"><a class=railName href="#'+key+'">'+name+'</a><a class=railTop href="#'+key+'" data-jump="'+key+'" aria-current="location"><span aria-hidden="true">↑</span> Overview</a><div class=railWide>'+links+'</div><details class=railCompact><summary aria-label="Choose a section of '+name+'"><span>Sections</span></summary><div>'+links+'</div></details></nav>'
 h=h.slice(0,end)+nav+h.slice(end)
 }
 return h
}
