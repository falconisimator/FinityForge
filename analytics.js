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
 const counter=document.getElementById('weeklyViews')
 let pending
 async function showViews(){
  const controller=new AbortController()
  pending=controller
  try{
   // Use only the home path. The site total may include feature events.
   const response=await window.fetch(origin+'/counter/%2F.json?start=week',{
    credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal
   })
   // GoatCounter returns a JSON zero with 404 until the first page view.
   if(!response.ok&&response.status!==404)return
   const {count}=await response.json()
   if(!response.ok&&count!=='0')return
   if(controller.signal.aborted||typeof count!=='string'||!/^\d{1,3}(?:[.,'’\s]?\d{3})*$/.test(count))return
   counter.textContent=count+(count==='1'?' view':' views')+' / 7 days'
   counter.hidden=false
  }catch{
   // A private or unavailable counter must never interrupt the generator.
  }
 }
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
  const wasAllowed=!!send
  send=choice==='allow'?request:undefined
  if(send&&!wasAllowed)showViews()
  if(!send){
   pending?.abort()
   counter.hidden=true
  }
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
