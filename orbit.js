const panelPhotos=[
  {
    "src": "sat0.webp",
    "alt": "Ezekiel beside a NASA sign",
    "y": 73
  },
  {
    "src": "sat1.jpeg",
    "alt": "Ezekiel kneeling on a trail with hands together",
    "y": 46
  },
  {
    "src": "sat2.jpeg",
    "alt": "Ezekiel with a giant Dragonite plush",
    "y": 61
  },
  {
    "src": "sat3.jpeg",
    "alt": "Ezekiel taking a mirror selfie",
    "y": 33
  }
]
const mission=document.querySelector('#mission')
const flight=document.querySelector('.flight')
const launch=document.createElement('button')
const track=flight.querySelector('.track')
const ship=track.querySelector('svg')
const trail=track.querySelector('.trail')
flight.removeAttribute('role')
for(const key of ['aria-valuemin','aria-valuemax','aria-valuenow','aria-label'])flight.removeAttribute(key)
launch.className='ship'
launch.disabled=true
launch.setAttribute('aria-label','Deploy satellite')
launch.setAttribute('aria-haspopup','dialog')
track.append(launch)
launch.append(ship)
mission.querySelector('.carrier').append(flight.querySelector('svg').cloneNode(true))
const sky=mission.querySelector('.sky')
for(let i=1;i<95;i++){
 const star=document.createElement('i')
 star.style.cssText='left:'+(i*37.711%100)+'%;top:'+(i*i*13.37%100)+'%;opacity:'+(i%6+1)/8
 sky.append(star)
}
panelPhotos.forEach((photo,i)=>{
 const cell=document.createElement('div')
 cell.className='cell'
 if(photo){
  const img=new Image()
  img.loading='lazy'
  img.src=photo.src
  img.alt=photo.alt
  img.style.objectPosition='50% '+photo.y+'%'
  cell.append(img)
 }else{
  cell.innerHTML='<svg viewBox="0 0 36 30" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="2" width="32" height="26" rx="3"/><circle cx="11" cy="10" r="3"/><path d="M3 24l9-8 5 4 7-9 10 12"/></svg><span>Photo 0'+(i+1)+'</span>'
 }
 mission.querySelector(i<2?'.port':'.starboard').append(cell)
})
function deploy(){
 if(launch.disabled)return
 launch.classList.remove('ready')
 if(!mission.open)mission.showModal()
 mission.classList.remove('play')
 void mission.offsetWidth
 mission.classList.add('play')
}
let start=0,from=0,target=0,position=0,previousCount=0,deployUnlocked=false
function unlockDeploy(){
 deployUnlocked=true
 if(launch.disabled){
  launch.disabled=false
  launch.classList.add('ready')
  launch.title='Click to deploy satellite'
 }
}
const jets=document.querySelectorAll('.jet')
function advance(count){
 if(count===previousCount)return
 from=position
 target=(count-1)*20
 start=performance.now()
 if(!previousCount){position=from=target;start-=1400}
 previousCount=count
}
function motion(now){
 const t=Math.min(1,Math.max(0,(now-start)/1300))
 const eased=t*t*(3-2*t)
 position=from+(target-from)*eased
 const thrust=from===target?0:Math.sin(Math.PI*t)
 launch.style.left=position+'%'
 trail.style.width=position+'%'
 if(((t===1&&previousCount===6)||deployUnlocked)&&launch.disabled){
   launch.disabled=false
   launch.classList.add('ready')
   launch.title='Click to deploy satellite'
 }
 const shake=launch.classList.contains('ready')?Math.pow(Math.max(0,Math.sin(now*.003)),2):0
 ship.style.transform='translateY('+(shake*1.9*Math.sin(now*.056))+'px) rotate('+(shake*5*Math.sin(now*.046)-thrust*5)+'deg)'
 const flicker=Math.sin(now*.034)+.45*Math.sin(now*.077)
 jets.forEach((jet,i)=>{
  if(i&&!mission.open)return
  const length=9+flicker*2.7+thrust*13+(i?4:0)
  const tip=12-length, y=14+2*Math.sin(now*.041)
  jet.querySelector('.plume').setAttribute('d','M12 8 Q5 7 '+tip+' '+y+' Q5 21 12 20Z')
  jet.querySelector('.flare').setAttribute('d','M12 10 Q6 10 '+(tip+length*.25)+' '+(28-y)+' Q6 18 12 18Z')
 })
 requestAnimationFrame(motion)
}
requestAnimationFrame(motion)
launch.onclick=deploy
mission.querySelector('.replay').onclick=deploy
mission.querySelectorAll('.dismiss,.return').forEach(b=>b.onclick=()=>mission.close())
mission.addEventListener('close',()=>mission.classList.remove('play'))
window.addEventListener('hashchange',()=>{if(mission.open)mission.close()})
