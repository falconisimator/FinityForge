// GoatCounter's /count endpoint accepts a fixed page path or an event.
// Never pass UI text, filenames, local keys, exceptions or browser URLs.
const actions=new Set([
 'library-open','scene-open','scene-save','scene-load','tile-save',
 'print-open','batch-open','scene-print','kofi-click','error-model',
 'error-analysis','error-batch','error-export','single-sided','double-sided'
])
const kinds=new Set([
 'cobble','dungeon','cave','grass','squares','flat',
 'PavingStones049','Rock030','Grass004','WoodFloor041',
 'pillar','stairs','ladder','stalagmite','plate'
])
const orientations=new Set(['1','2','3','4','F1','F2'])

export function eventName(action,value){
 if(actions.has(action))return action
 if(action==='tile'){
  if(kinds.has(value))return 'tile-'+value
  if(typeof value==='string'&&value.startsWith('cg-'))return 'tile-ambientcg'
  if(typeof value==='string'&&value.startsWith('local-'))return 'tile-imported'
 }
 if(action==='orientation'&&orientations.has(value))return 'bed-'+value
 if(action==='download'&&Number.isSafeInteger(value)&&value>0)return 'stl-pieces-'+value
}

// A public GoatCounter event has no quantity field. Group copies in powers
// of four to keep both reads and export requests bounded on large plates.
const weights=[4096,1024,256,64,16,4,1]
export function exportGroups(n){
 const groups=[]
 if(!Number.isSafeInteger(n)||n<1||n>65535)return groups
 for(const weight of weights){
  while(n>=weight){groups.push(weight);n-=weight}
 }
 return groups
}
export function trackTiles(n){
 if(send)for(const weight of exportGroups(n))send('tiles-exported-'+weight)
}

async function publicCount(origin,path){
 const response=await window.fetch(origin+'/counter/'+path,{
  credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'
 })
 const {count}=await response.json()
 // GoatCounter returns JSON zero with 404 until a path has its first hit.
 if(response.status===404&&count==='0')return 0
 if(!response.ok||typeof count!=='string'||!/^\d{1,3}(?:[.,'’\s]?\d{3})*$/.test(count))throw Error('Invalid counter')
 return Number(count.replace(/\D/g,''))
}

async function showCounter(id,total,singular,plural){
 const label=document.getElementById(id)
 const value=document.createElement('strong')
 value.textContent='…'
 label.replaceChildren(value,' '+plural)
 label.hidden=false
 try{
  const n=await total
  if(!Number.isSafeInteger(n))throw Error('Invalid total')
  value.textContent=n.toLocaleString('en-US')
  label.replaceChildren(value,' '+(n===1?singular:plural))
 }catch{
  value.textContent='—'
  label.title='Count unavailable. The public GoatCounter request was blocked or failed.'
  label.setAttribute('aria-label',plural+' unavailable')
 }
}

function showPublicCounts(origin){
 showCounter('weeklyViews',publicCount(origin,'%2F.json?start=week'),'view / 7 days','views / 7 days')
 const groups=weights.map(async weight=>weight*await publicCount(origin,'tiles-exported-'+weight+'.json'))
 showCounter('tilesExported',Promise.all(groups).then(values=>values.reduce((a,b)=>a+b,0)),'tile exported','tiles exported')
}

let send
export function track(action,value){
 if(!send)return
 const name=eventName(action,value)
 if(name)send(name)
}

export function startAnalytics(){
 const code=document.querySelector('meta[name="goatcounter-site"]')?.content
 if(location.origin!=='https://finityforge.eu'||!code||!/^[a-z0-9][a-z0-9-]{0,62}$/.test(code))return
 const origin='https://'+code+'.goatcounter.com'
 const endpoint=origin+'/count'
 showPublicCounts(origin)
 const key='finityforge.analytics.v1.'+code
 const settings=document.getElementById('privacy')
 const prompt=document.getElementById('analyticsChoice')
 const label=document.getElementById('analyticsLabel')
 const read=()=>{try{return localStorage.getItem(key)}catch{return null}}
 let counted=false
 function request(name){
  const query=new URLSearchParams({p:name||'/',rnd:String(Math.random())})
  if(name){query.set('e','1');query.set('ns','1')}
  try{
   window.fetch(endpoint+'?'+query,{
    mode:'no-cors',credentials:'omit',cache:'no-store',
    referrerPolicy:'no-referrer',keepalive:true
   }).catch(()=>{})
  }catch{}
 }
 function apply(choice){
  send=choice==='allow'?request:undefined
  label.textContent=send?'Usage analytics are on':'Optional usage analytics'
  prompt.hidden=choice==='allow'||choice==='decline'
  settings.setAttribute('aria-expanded',String(!prompt.hidden))
  if(send&&!counted){counted=true;send()}
 }
 function choose(value){
  apply(value)
  try{localStorage.setItem(key,value)}catch{}
  settings.focus({preventScroll:true})
 }
 settings.hidden=false
 settings.onclick=()=>{
  prompt.hidden=!prompt.hidden
  settings.setAttribute('aria-expanded',String(!prompt.hidden))
  if(!prompt.hidden)document.getElementById('declineAnalytics').focus({preventScroll:true})
 }
 document.getElementById('allowAnalytics').onclick=()=>choose('allow')
 document.getElementById('declineAnalytics').onclick=()=>choose('decline')
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(read())})
 apply(read())
}
