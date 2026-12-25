const projects=[
 [
  "solar",
  "HSFL",
  "Space",
  "CubeSat Solar Panel Design & Testing"
 ],
 [
  "management",
  "Team RoSE",
  "Leadership",
  "Mars Rover Project Management"
 ],
 [
  "avionics",
  "Team RoSE",
  "Electrical",
  "Rover Power Distribution"
 ],
 [
  "pcb",
  "PCB Design",
  "Electrical",
  "High-Current DC–DC Converter Design"
 ],
 [
  "ground",
  "Hawaiʻi Aspiring Aerospace Engineering Academy",
  "Space",
  "Satellite Ground Station Development"
 ],
 [
  "cubesat",
  "CubeSat Team",
  "Space",
  "CubeSat Avionics & Power Systems"
 ],
 [
  "rascal",
  "Team RoSE · NASA RASC-AL",
  "Space",
  "Project PETAL: Lunar Surface Power"
 ],
 [
  "ostem",
  "NASA OSTEM · S3VI",
  "Software",
  "Spacecraft Processor Selection Tool"
 ]
]
const sports=['Hiking','Volleyball','Badminton','Jiu-Jitsu','Judo','Wrestling','Weightlifting','Running','Rock Climbing']
function frame(label,n){
 let lines=''
 for(let j=0;j<42;j++){
 const t=j/41,angle=170*t+17*n
 lines+='<ellipse cx="200" cy="200" rx="'+(150-24*Math.sin(t*6.28+n))+'" ry="'+(44+26*Math.cos(t*6.28+n))+'" transform="rotate('+angle+' 200 200)" stroke="hsl('+(222+35*t)+' 95% 74%)"/>'
 }
 return '<figure class="frame" aria-label="'+label+' placeholder"><i>+</i><i>+</i><i>+</i><em>FIG. '+String(n).padStart(2,'0')+'</em><svg viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke-width=".8" opacity=".72">'+lines+'</svg><span>'+label+' / Placeholder</span></figure>'
}
const visitedTabs=new Set()
const tabs=['home','work','experience','beyond','about','contact']
try{for(const t of JSON.parse(sessionStorage.getItem('portfolioTabsSix')||'[]'))if(tabs.includes(t))visitedTabs.add(t)}catch{}
const projectAliases={power:'avionics',converter:'pcb',petal:'rascal',outside:'beyond'}
const sectionTitles={home:'Ezekiel De Guzman. — Portfolio',work:'Selected Work — Portfolio',experience:'Experience — Portfolio',beyond:'Beyond Engineering — Portfolio',about:'About Me — Portfolio',contact:'Get in Touch. — Portfolio'}
let activeTab='',openProject=null
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)')
function markSeen(tab){
 if(!tabs.includes(tab))return
 visitedTabs.add(tab)
 try{sessionStorage.setItem('portfolioTabsSix',JSON.stringify([...visitedTabs]))}catch{}
 const meter=document.querySelector('.flight')
 meter.querySelectorAll('.nodes i').forEach((node,i)=>node.classList.toggle('lit',visitedTabs.has(tabs[i])))
 meter.title=visitedTabs.size===tabs.length?'All sections seen — click the rocket to deploy satellite':'Still to explore: '+tabs.filter(t=>!visitedTabs.has(t)).map(t=>t[0].toUpperCase()+t.slice(1)).join(', ')
 if(visitedTabs.size===tabs.length&&typeof unlockDeploy==='function')unlockDeploy()
}
function setActive(tab){
 if(!tabs.includes(tab))return
 markSeen(tab)
 if(tab===activeTab)return
 activeTab=tab
 document.querySelectorAll('nav a').forEach(a=>{
  const on=a.hash==='#'+tab
  a.classList.toggle('active',on)
  if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')
 })
 document.title=sectionTitles[tab]
 advance(tabs.indexOf(tab)+1)
}
function scrollToElement(el,smooth=true){
 if(!el)return
 el.scrollIntoView({behavior:smooth&&!reducedMotion.matches?'smooth':'auto',block:'start'})
}
function goToSection(tab,smooth=true){
 const el=document.getElementById(tab)
 if(!el)return
 setActive(tab)
 scrollToElement(el,smooth)
}
function closeProject(){
 const panel=document.getElementById('projectPanel')
 if(panel)panel.remove()
 document.querySelectorAll('.tile[data-project]').forEach(tile=>tile.setAttribute('aria-expanded','false'))
 const was=openProject
 openProject=null
 return was
}
function expandProject(id,options={}){
 const index=projects.findIndex(p=>p[0]===id)
 if(index<0)return false
 if(options.toggle&&openProject===id){closeProject();return true}
 const tile=document.querySelector('.tile[data-project="'+id+'"]')
 if(!tile)return false
 let panel=document.getElementById('projectPanel')
 if(!panel){panel=document.createElement('div');panel.id='projectPanel';panel.className='projectPanel'}
 panel.innerHTML=story(index)
 tile.after(panel)
 document.querySelectorAll('.tile[data-project]').forEach(t=>t.setAttribute('aria-expanded',String(t===tile)))
 openProject=id
 setActive('work')
 if(options.scroll!==false)requestAnimationFrame(()=>scrollToElement(panel,options.smooth!==false))
 return true
}
function resolveHash(){
 const raw=(location.hash.slice(1)||'home').toLowerCase()
 return projectAliases[raw]||raw
}
function handleHash(smooth=false){
 const key=resolveHash()
 if(projects.some(p=>p[0]===key))expandProject(key,{smooth})
 else if(tabs.includes(key))goToSection(key,smooth)
 else goToSection('home',smooth)
}
function aboutHTML(){
 return `<div class="hero aboutIntro"><div><h1>About Me</h1>
<p>I’m competitive enough to try just about any sport and decent enough at most of them to keep coming back. Golf and baseball are the exceptions. Whatever my hips are supposed to do during a swing, they’re keeping it a secret.</p>
<p>I watched a lot of Vsauce as a kid. I could spend hours going down rabbit holes about space, especially cosmology. That explains the satellites. As for why I picked electrical engineering? Mechanical engineering confused me too much.</p>
<p>I think people do their best work when they feel comfortable asking questions.</p>
<p>My dream is to travel the world for engineering. I want to land somewhere new because there’s something to build and a team to build it with. Becoming a mysterious millionaire is also on the list.</p></div>`+'<button class="aboutPhoto" data-photo="28" aria-label="Enlarge portrait"><img loading="lazy" decoding="async" src="28.jpg" alt="Ezekiel De Guzman in front of the NASA flag"></button>'+'</div>'
}
function renderAll(){
 const main=document.querySelector('main')
 main.innerHTML=
  '<div class="pageSection" id="home">'+homeHTML()+'</div>'+
  '<div class="pageSection" id="work">'+workHTML()+'</div>'+
  '<div class="pageSection" id="experience">'+experienceHTML()+'</div>'+
  '<div class="pageSection" id="beyond">'+beyondPage()+'</div>'+
  '<div class="pageSection" id="about">'+aboutHTML()+'</div>'+
  '<div class="pageSection" id="contact"><div class="lead contactView"><div class="copy"><div class="micro city">Honolulu, Hawaiʻi</div><h1>Get in <span>Touch.</span></h1>'+socials(true)+'</div></div></div>'
}
function setupScrollspy(){
 const sections=tabs.map(tab=>document.getElementById(tab)).filter(Boolean)
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id)
  },{rootMargin:'-38% 0px -55% 0px',threshold:0})
  sections.forEach(section=>observer.observe(section))
 }
 let ticking=false
 window.addEventListener('scroll',()=>{
  if(ticking)return
  ticking=true
  requestAnimationFrame(()=>{
   ticking=false
   const nearBottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4
   if(nearBottom)setActive('contact')
   else if(!('IntersectionObserver' in window)){
    const current=[...sections].reverse().find(section=>section.getBoundingClientRect().top<=window.innerHeight*.45)
    if(current)setActive(current.id)
   }
  })
 },{passive:true})
}
function init(){
 renderAll()
 setupScrollspy()
 visitedTabs.forEach(tab=>markSeen(tab))
 if(location.hash)handleHash(false)
 else setActive('home')
}
const skills=['Photovoltaics / KiCad','Project Management / Integration','Rover Avionics','KiCad / PSpice','Ground Systems / Tracking','Spacecraft Power Planning','HVDC / Energy Storage','Python / React']
function tile(i){
 const p=projects[i],c=cases[p[0]],pic=c[11]
 const visual=pic?'<div class="cover"><img loading="lazy" decoding="async" src="'+photoFile(pic[0])+'" alt="'+pic[1]+'"></div>':frame('Project Photo',i+1)
 return '<a class="tile" data-project="'+p[0]+'" aria-expanded="false" aria-controls="projectPanel" href="#'+p[0]+'">'+visual+'<div><small>'+p[1]+'</small><h3>'+p[3]+'</h3><p>'+skills[i]+'</p>'+badge(c[0])+'</div></a>'
}
function homeHTML(){
 return `<div class="lead"><div class="copy"><div class="micro city">Honolulu, Hawaiʻi</div>
 <h1>Ezekiel <span>De Guzman.</span></h1>
 <div class="education"><span>Electrical / Aerospace</span><span>UH M&#257;noa &middot; Fall &rsquo;28</span></div>
 <div class="choices"><a href="#work">Work ↗</a><a href="#experience">Experience ↗</a><a href="#beyond">Beyond ↗</a><a href="#contact">Contact ↗</a></div>${socials(false)}</div>${chipArt()}</div>`
}
function workHTML(){
 return `<div class="workTop"><h1>Selected Work</h1><small>${order.length} Projects</small></div><section id="projects"><div id="gallery"><div class="featured">${order.slice(0,3).map(tile).join("")}</div><h3 class="more">More Projects</h3><div class="grid">${order.slice(3).map(tile).join("")}</div></div></section>`
}
function experienceHTML(){
 return `<div class="workTop"><h1>Experience</h1></div><section id="timeline"><div class="timeline">${career()}</div></section>`
}
window.addEventListener('hashchange',()=>handleHash(true))
init()
document.addEventListener('click',event=>{
 const closeButton=event.target.closest('[data-close-project-button]')
 if(closeButton){
  const was=closeProject()
  history.pushState(null,'','#work')
  const tile=was&&document.querySelector('.tile[data-project="'+was+'"]')
  if(tile)scrollToElement(tile,true)
  return
 }
 const link=event.target.closest('a[href^="#"]')
 if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return
 const raw=link.hash.slice(1).toLowerCase(),key=projectAliases[raw]||raw
 if(projects.some(p=>p[0]===key)){
  event.preventDefault()
  if(link.classList.contains('tile')&&openProject===key){
   closeProject()
   history.pushState(null,'','#work')
   return
  }
  history.pushState(null,'','#'+key)
  expandProject(key,{smooth:true})
  return
 }
 if(tabs.includes(key)){
  event.preventDefault()
  if(link.hasAttribute('data-close-project'))closeProject()
  history.pushState(null,'','#'+key)
  goToSection(key,true)
 }
},true)
function socials(full){
 return `<div class="socials"><a href="https://www.linkedin.com/in/ezekiel-de-guzman-b333ba385/" target="_blank" rel="noopener noreferrer"><strong>in</strong> LinkedIn ↗</a><button type="button" data-copy aria-label="Copy Email address"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M3 14H2V2H14V3"/></svg><span aria-live="polite">${full?'dgezekiel19@gmail.com':'Copy Email'}</span></button></div>`
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-copy]')
 if(!b)return
 const label=b.querySelector('span'),email='dgezekiel19@gmail.com'
 b.dataset.original ||= label.textContent
 let ok=false
 try{await navigator.clipboard.writeText(email);ok=true}catch{
 const field=document.createElement('textarea')
 field.value=email;field.style='position:fixed;opacity:0;top:0'
 document.body.append(field);field.select()
 try{ok=document.execCommand('copy')}catch{}
 field.remove();b.focus()
 }
 clearTimeout(b.reset)
 label.textContent=ok?'Email copied!':email
 if(ok)b.reset=setTimeout(()=>label.textContent=b.dataset.original,2100)
 else{const range=document.createRange();range.selectNodeContents(label);const selection=getSelection();selection.removeAllRanges();selection.addRange(range)}
})
function career(){
 const roles=[
 ['Dec 2026 – Present','Project Manager','Team RoSE','rose.png','I manage 35 members across eight subteams, coordinate subsystem integration and oversee a budget of about $30,000.','management'],
 ['May 2026 – Present','Satellite Avionics Engineer','Hawaiʻi Space Flight Laboratory','hsfl.png','I design solar panel PCBs, characterize photovoltaic cells and test bypass protection. I also build spacecraft wiring harnesses and document electrical interfaces.','solar'],
 ['Sep 2025 – Present','Avionics Lead','Team RoSE','rose.png','I lead electrical integration for the rover, manage its power budget and train teammates in PCB design and wiring.','avionics'],
 ['Sep 2025 – Present','Avionics Lead','Hawaii Aspiring Aerospace Engineering Academy','haaea.png','I lead early power planning for a debris-avoidance CubeSat.','cubesat'],
 ['May 2026–Present','Ground Station Development','Hawaii Aspiring Aerospace Engineering Academy','haaea.png','I support development of a rotating ground station for satellite tracking and reception.','ground'],
 ['Jun – Aug 2026','Software Engineer Intern','NASA Ames Research Center','nasa.png','I built a processor selection module for the Small Spacecraft Systems Virtual Institute using Python and React. It evaluates more than 200 processors against mission requirements.','ostem'],
 ['Sep 2025 – Jun 2026','NASA RASC-AL Researcher','Team RoSE','rose.png','I proposed storage and distribution concepts, created most of the system diagrams and contributed to the technical paper for our proposal, one of 14 national finalists.','rascal']
 ]
 return roles.map(([date,title,org,logo,body,id])=>`<article class="roleRow"><div class="roleHead"><small>${date}</small><img loading="lazy" decoding="async" src="${logo}" alt=""><div><h3>${title}</h3><p>${org}</p></div><a href="#${id}" aria-label="View project for ${title} at ${org}">Project &#8599;</a></div><div class="roleInfo"><p>${body}</p></div></article>`).join("")
}
function drawCircuits(){
 const w=window.innerWidth,h=window.innerHeight
 let paths=''
 const step=Math.min(14,w/46)
 for(let edge=0;edge<4;edge++){
 const width=edge%2?h:w,depth=edge%2?w:h
 const transform=['','translate('+w+' 0) rotate(90)','translate('+w+' '+h+') rotate(180)','translate(0 '+h+') rotate(270)'][edge]
 paths+='<g transform="'+transform+'">'
 for(let group=0;group<3;group++){
 const x=width*(.055+.32*group)+((edge+group)%3)*step
 const bend=.085*depth+((edge*3+group*5)%7)*step
 const span=Math.min(.15*width,.18*depth)
 for(let j=0;j<5;j++){
 const start=x+j*step, y=bend+(4-j)*step*.48
 const endX=start+span, endY=y+span+depth*(.05+.025*((j*3+edge+group)%6))
 const d='M'+start+' -4 V'+y+' l'+span+' '+span+' V'+endY
 const delay=-((edge*3.43+group*1.3+j*.21)%8)
 paths+='<path d="'+d+'"/><circle cx="'+endX+'" cy="'+endY+'" r="3"/>'
 if(j%2===0)paths+='<path class="current" pathLength="100" style="animation-delay:'+delay+'s" d="'+d+'"/>'
 }
 }
 paths+='</g>'
 }
 document.getElementById('circuits').innerHTML='<svg width="100%" height="100%" fill="none" stroke="#7785ff" stroke-opacity=".22" stroke-width="1.1">'+paths+'</svg>'
}
drawCircuits()
let resizeTimer
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(drawCircuits,120)})

function chipArt(){
 let wires=''
 for(let side=0;side<4;side++){
  for(let i=0;i<11;i++){
   const y=150+10*i,x=280+Math.abs(5-i)*11,dy=(i-5)*24
   const end=x+Math.abs(dy)+25+(i*47+side*29)%117
   const d='M254 '+y+' H'+x+' l'+Math.abs(dy)+' '+dy+' H'+end
   wires+='<g transform="rotate('+side*90+' 200 200)" opacity="'+(.35+((i+side)%4)*.18)+'"><path d="'+d+'"/><circle cx="'+end+'" cy="'+(y+dy)+'" r="3" fill="#10132d"/><path stroke-width="4" d="M254 '+y+'h10"/>'+(i%3===1?'<path class="charge" pathLength="100" style="animation-delay:-'+(i*.4+side*1.7)+'s" d="'+d+'"/>':'')+'</g>'
  }
 }
 return '<svg class="board" viewBox="-25 -25 450 450" aria-hidden="true"><defs><linearGradient id="silicon" x2="1" y2="1"><stop stop-color="#353862"/><stop offset=".53" stop-color="#141734"/><stop offset="1" stop-color="#090b1b"/></linearGradient></defs><g fill="none" stroke="#7785ff" stroke-width="1.2">'+wires+'<rect x="146" y="146" width="108" height="108" rx="7" fill="#10132d"/><rect x="153" y="153" width="94" height="94" rx="4" fill="url(#silicon)" stroke-opacity=".55"/><circle cx="164" cy="164" r="3" fill="#9696ff"/></g></svg>'
}

function hobbies(){
 return [
 [[4,0,1,2,3],"The view is never guaranteed. The muddy shorts are."],
 [[22,23,24],"Used to skip class to play volleyball. Happy to report that this behavior is now under control."],
 [[10,25],"Surprisingly competitive for something that started with a $15 racket set."],
 [[21,18,19,20],"5 AM sessions with the morning crew. No-gi preferred. Medically allergic to the gi."],
 [[5,6,7],"Where my martial arts journey began. Somehow made it to sixth in the state."],
 [[8,9],"Fooled around, learned a lot, and ended up enjoying it more than judo. Still the best cardio I’ve ever done."],
 [[11,17,12,13],"Benched 225 lb at 133 lb bodyweight. Still waiting for my squat to catch up."],
 [[],"No photographic evidence. You’ll have to take my word for it."],
 [[14,16,15],"Occasionally defying gravity. Usually losing."]
 ]
}
function pastimeMedia(n,title){
 if(n===25)return '<div class="court" role="img" aria-label="Badminton match at Klum Gym"></div>'
 if([7,9,15,16,17,23,24].includes(n))return '<video controls playsinline preload="metadata" src="life-'+n+'.mp4"></video>'
 return '<img loading="lazy" src="life-'+n+'.jpeg" alt="'+title+'">'
}
function beyondPage(){
 return '<div class="page"><small>Outside of College</small><h1>Beyond Engineering</h1></div><section class="pastimes">'+hobbies().map(([ids,caption],i)=>{
 let title=sports[i]
 let art=ids.length?'<button data-pastime="'+i+'" aria-label="Open '+title+' gallery">'+pastimeMedia(ids[0],title)+'<span>'+ids.length+' ↗</span></button>':'<div class="running-art" aria-hidden="true"><svg viewBox="0 0 320 220" fill="none" stroke="currentColor" transform="rotate(-22)">'+[0,8,16,24,32].map(r=>'<rect x="'+(50+r)+'" y="'+(44+r)+'" width="'+(220-2*r)+'" height="'+(132-2*r)+'" rx="'+(66-r)+'"/>').join('')+'<circle cx="192" cy="60" r="5" fill="white"/></svg></div>'
 return '<article>'+art+'<h3>'+title+'</h3><p>'+caption+'</p></article>'
 }).join('')+'</section><dialog id="pastime"><div><strong></strong><button aria-label="Close gallery">×</button></div><section></section><div><button aria-label="Previous">←</button><small></small><button aria-label="Next">→</button></div></dialog>'
}
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-pastime]')
 if(!b)return
 const i=+b.dataset.pastime, ids=hobbies()[i][0],d=document.querySelector('#pastime'),stage=d.querySelector('section')
 let pos=0
 function move(delta){
 pos=(pos+delta+ids.length)%ids.length
 stage.innerHTML=pastimeMedia(ids[pos],sports[i])
 d.querySelector('small').textContent=(pos+1)+' / '+ids.length
 }
 d.querySelector('strong').textContent=sports[i]
 const [close,prev,next]=d.querySelectorAll('button')
 close.onclick=()=>d.close()
 prev.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 d.onkeydown=e=>{if(e.target.tagName!=='VIDEO' && ['ArrowRight','ArrowLeft'].includes(e.key))move(e.key==='ArrowRight'?1:-1)}
 d.onclose=()=>stage.replaceChildren()
 move(0)
 d.showModal()
})
