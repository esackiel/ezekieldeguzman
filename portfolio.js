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
const visitedTabs=new Set()
const tabs=['home','about','work','experience','beyond','contact']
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
 meter.title=visitedTabs.size===tabs.length?'All sections seen — click the rocket to deploy satellite':'Still to explore: '+tabs.filter(t=>!visitedTabs.has(t)).map(t=>t==='work'?'Projects':t[0].toUpperCase()+t.slice(1)).join(', ')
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
 return `<div class="aboutIntro"><div><h1>About Me</h1>
<p>I'm Ezekiel, an electrical engineering student at the University of Hawaiʻi at Mānoa interested in aerospace and power electronics.</p>
<p>I spend most of my time building things, learning things, and finding more things to get involved in than I probably should.</p>
<p>Outside of engineering, I'm competitive enough to try just about any sport and decent enough at most of them to keep coming back.</p></div>
<button class="aboutPhoto" data-photo="28" aria-label="Enlarge portrait"><img loading="lazy" decoding="async" src="28.jpg" alt="Ezekiel De Guzman in front of the NASA flag"></button></div>
<section class="story" aria-labelledby="story-heading"><h2 id="story-heading">Story</h2><div>
<h3>How do I become like him?</h3>
<p>I've always admired people who seem to have it all figured out. The discipline, the work ethic, and the almost unreasonable confidence that they'll figure something out regardless of how difficult it might be.</p>
<p>Whenever I meet someone like that, I find myself wondering, <em>how do I become like him?</em></p>
<p>I used to assume that people who accomplished extraordinary things had very little time for anything else. These days, the people who impress me most are the ones who somehow make time for everything.</p>
<h3>What if?</h3>
<p>I almost turned down an opportunity to work at NASA because the gap between what I knew and what I thought I needed to know felt overwhelming.</p>
<p>I'm glad I went anyway.</p>
<p>I think about how differently things would've turned out had I said no. It makes me wonder how many other opportunities I've overlooked simply because I didn't think I was ready.</p>
<p>It's a big reason why I involve myself in so many things. Every conversation, experience, and opportunity has the potential to change the direction of my life.</p>
<h3>A little perspective</h3>
<p>I watched a lot of Vsauce growing up. I was fascinated by cosmology, time dilation, relativity, and the sheer scale of the universe.</p>
<p>Every once in a while, I find myself thinking about how insignificant everything we do is in the grand scheme of things.</p>
<p>Strangely enough, I find that comforting.</p>
<p>If we're really that insignificant, what's there to be so afraid of?</p>
<h3>What's next?</h3>
<p>I don't think I'll ever reach a point where I'm completely satisfied with what I've accomplished. There's always going to be something else I want to learn, somewhere else I want to go, or someone else I want to become.</p>
<p>I think I like it that way.</p>
<p>I still meet people who make me wonder how I can become like them.</p>
<p><em>I hope I always do.</em></p>
</div></section>`
}
function renderAll(){
 const main=document.querySelector('main')
 main.innerHTML=
  '<div class="pageSection" id="home">'+homeHTML()+'</div>'+
  '<div class="pageSection" id="about">'+aboutHTML()+'</div>'+
  '<div class="pageSection" id="work">'+workHTML()+'</div>'+
  '<div class="pageSection" id="experience">'+experienceHTML()+'</div>'+
  '<div class="pageSection" id="beyond">'+beyondPage()+'</div>'+

  '<footer class="pageSection" id="contact"><h1>Get in touch</h1><a class="email" href="mailto:dgezekiel19@gmail.com">dgezekiel19@gmail.com</a>'+socials(false)+'<a href="#home">Back to top ↑</a></footer>'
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
function homeHTML(){
 return `<div class="intro"><div class="identity"><h1>Ezekiel<br>De Guzman</h1><p>Electrical / Aerospace</p>
 <div class="byline">University of Hawaiʻi at Mānoa<br>Honolulu, Hawaiʻi &nbsp; / &nbsp; Fall ’28</div>
 ${socials(false)}</div>
 <aside class="now"><h2>Currently</h2><ul>
<li><a href="#solar">Developing CubeSat solar panels at Hawaiʻi Space Flight Laboratory.</a></li>
<li><a href="#management">Leading Team RoSE toward the University Rover Challenge.</a></li>
<li>Studying electrical engineering at UH Mānoa.</li>
</ul></aside></div>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-step]')
 if(!b)return
 const rail=document.querySelector('.pastimes'),cards=[...rail.children]
 const next=cards.filter(card=>(card.offsetLeft-rail.scrollLeft)*Number(b.dataset.step)>2)
 const target=Number(b.dataset.step)>0?next[0]:next.at(-1)
 if(target)rail.scrollTo({left:target.offsetLeft,behavior:reducedMotion.matches?'auto':'smooth'})
})
function tile(i){
 const [id,org,,title]=projects[i],c=cases[id],pic=c[11]
 const src=id==='solar'?'6232.jpg':id==='avionics'?'18.jpg':photoFile(pic[0])
 return `<a class="tile" data-project="${id}" aria-expanded="false" href="#${id}"><div class="cover"><img loading="lazy" src="${src}" alt=""></div><div class="projectName"><small>${org}</small><h3>${title.replace(' ↗','')}</h3></div><span class="projectState">${c[0]}</span><span class="openSign" aria-hidden="true"></span></a>`
}
function workHTML(){
 return '<div class="workTop"><h1>Selected Work</h1></div><section id="gallery">'+[0,3,2,7,6,4,5,1].map(tile).join('')+'</section>'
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
 return `<div class="socials"><a href="https://www.linkedin.com/in/ezekiel-de-guzman-b333ba385/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><button type="button" data-copy aria-label="Copy Email address"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M3 14H2V2H14V3"/></svg><span aria-live="polite">${full?'dgezekiel19@gmail.com':'Copy Email'}</span></button></div>`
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
 return roles.map(([date,title,org,logo,body,id])=>`<article class="roleRow"><div class="roleHead"><small>${date}</small><img loading="lazy" decoding="async" src="${logo}" alt=""><div><h3>${title}</h3><p>${org}</p></div><a href="#${id}" aria-label="View project for ${title} at ${org}">Project →</a></div><div class="roleInfo"><p>${body}</p></div></article>`).join("")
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
 return '<div class="page"><h1>Beyond Engineering</h1><div class="arrows"><button data-step="-1" aria-label="Previous activities">←</button><button data-step="1" aria-label="Next activities">→</button></div></div><section class="pastimes" tabindex="0" aria-label="Activities">'+hobbies().map(([ids,caption],i)=>{
 let title=sports[i]
 let art=ids.length?'<button data-pastime="'+i+'" aria-label="Open '+title+' gallery">'+pastimeMedia(ids[0],title)+'<span>'+ids.length+' ↗</span></button>':'<div class="running-art" aria-hidden="true"><svg viewBox="0 0 320 220" fill="none" stroke="currentColor" transform="rotate(-22)">'+[0,8,16,24,32].map(r=>'<rect x="'+(50+r)+'" y="'+(44+r)+'" width="'+(220-2*r)+'" height="'+(132-2*r)+'" rx="'+(66-r)+'"/>').join('')+'<circle cx="192" cy="60" r="5" fill="white"/></svg></div>'
 return '<article class="'+([1,3,5].includes(i)?'wide':'tall')+'">'+art+'<h3>'+title+'</h3><p>'+caption+'</p></article>'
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

