import {clipGeometry,minWall} from './connectors.js'
import {track,trackTiles,startAnalytics} from './analytics.js'
import {library} from './library.js'
import {processingPanel} from './processing.js'
import {saved,remember,limits,tileSettings} from './settings.js'
import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {STLExporter} from 'three/examples/jsm/exporters/STLExporter.js'
import {Printer,Download,Plus,Minus,Scan,Box,Library,Grid2x2,ShieldCheck,FlipVertical2,RotateCcw,ChevronDown,ExternalLink} from 'lucide'
import {maps,registerMap,forgetMap,floors as original} from './surfaces.js'
import {pillars} from './structures.js'
import {designMesh} from './model.js'
import {textureBrowser} from './textures.js'
import thumbs from './thumbs.js'
import {preview,orient,orientations,bedFor} from './preview.js'
import {appearancePanel} from './appearance.js'

const $=id=>document.getElementById(id)
function icon(name){
 const data={Printer,Download,Plus,Minus,Scan,Box,Library,Grid2x2,ShieldCheck,FlipVertical2,RotateCcw,ChevronDown,ExternalLink}[name]
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+data.map(([tag,o])=>'<'+tag+' '+Object.entries(o).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
}
document.querySelectorAll('i').forEach(el=>el.outerHTML=el.dataset.i==='Github'?'GitHub '+icon('ExternalLink'):icon(el.dataset.i))
document.querySelectorAll('button[title]').forEach(el=>el.setAttribute('aria-label',el.title))
startAnalytics()
const floors={...original,...maps}
const categories={'Floors':original,'ambientCG':maps,'Structures':{pillar:'Stone pillar',stalagmite:'Stalagmite',ladder:'Ladder',stairs:'Staircase'},'Foundation':{plate:'Baseplate'}}
const names=Object.assign({},...Object.values(categories))
const presets=Object.entries(maps).map(([key,title])=>({key,title,id:key,thumbnail:thumbs[key],preset:true}))
const shortcuts=document.createElement('div')
shortcuts.id='topTextures'
shortcuts.className='tileGroup'
shortcuts.setAttribute('role','group')
shortcuts.setAttribute('aria-label','Most used textures')
const browse=document.createElement('button')
browse.id='browse'
browse.textContent='Search ambientCG'
function tileButton(key,select){
 const b=document.createElement('button'),img=new Image(),label=document.createElement('span')
 b.dataset.type=key
 b.title=label.textContent=names[key]
 img.alt=''
 if(thumbs[key])img.src=thumbs[key]
 else textures.thumbnail(img,key)
 b.append(img,label)
 b.onclick=()=>select(key)
 return b
}
for(const [group,list] of Object.entries(categories)){
 $('library').insertAdjacentHTML('beforeend','<h3>'+group+'</h3>')
 if(list===maps){
  $('library').append(shortcuts,browse)
  continue
 }
 const groupTiles=document.createElement('div')
 groupTiles.className='tileGroup'
 for(const key of Object.keys(list))groupTiles.append(tileButton(key,chooseType))
 $('library').append(groupTiles)
}
function refreshShortcuts(){
 const usage=key=>saved['usage-'+key]
 const top=Object.keys(maps).sort((a,b)=>
  (usage(b)?.count||0)-(usage(a)?.count||0)||(usage(b)?.last||0)-(usage(a)?.last||0)
 ).slice(0,3)
 shortcuts.replaceChildren(...top.map(key=>{
  const b=tileButton(key,chooseTexture)
  b.setAttribute('aria-current',String((flipped?p?.back:p?.type)===key))
  return b
 }))
}
function recordUse(key){
 const id='usage-'+key
 const count=saved[id]?.count
 remember(id,{count:(Number.isSafeInteger(count)?count:0)+1,last:Date.now()})
 refreshShortcuts()
}
function chooseTexture(key){
 recordUse(key)
 chooseType(key)
}
let collection
const textures=textureBrowser({
 inUse:key=>collection?.inUse(key),
 presets,select:chooseTexture,
 register({key,title},loader){
  registerMap(key,title,loader)
  floors[key]=names[key]=title
 },
 remove({key}){
  forgetMap(key)
  delete saved['paint-'+key]
  delete saved['reversePaint-'+key]
  delete saved['palette-'+key]
  delete saved['filament-'+key]
  delete floors[key];delete names[key]
  delete saved['usage-'+key]
  refreshShortcuts()
  if(p.type===key||p.back===key)selectType(p.type===key?'cobble':p.type)
  else settings()
 }
})
browse.onclick=textures.open
const main=document.querySelector('main')
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,1200)
camera.up.set(0,0,1)
let renderer,controls,mesh,span=80,version=0,flipped=false
let print=null,side='1',oldView
const shadow=document.createElement('canvas')
shadow.width=shadow.height=512
const ctx=shadow.getContext('2d')
const texture=new T.CanvasTexture(shadow)
const contact=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}))
scene.add(contact)
const grid=new T.GridHelper(1800,180,0xaab3b9,0xaab3b9)
grid.rotation.x=Math.PI/2
grid.material.transparent=true
grid.material.opacity=.32
scene.add(grid)
scene.add(new T.HemisphereLight(0xfffcf8,0xc0c7d2,1.58))
const sun=new T.DirectionalLight(0xfff8ec,2.52)
sun.position.set(-35,-60,80)
scene.add(sun)
const fill=new T.DirectionalLight(0xffffff,.53)
fill.position.set(45,28,30)
scene.add(fill)
function render(){
 if(!renderer)return
 renderer.render(scene,camera)
 const c=$('axis').getContext('2d')
 c.clearRect(0,0,164,164)
 c.font='bold 20px Inter, Arial'
 c.textAlign='center'
 c.textBaseline='middle'
 const dirs=['X','Y','Z'].map((l,i)=>{
  const v=new T.Vector3().setComponent(i,1).applyQuaternion(camera.quaternion.clone().invert())
  return {l,x:82+52*v.x,y:82-52*v.y,z:v.z,color:['#d65b50','#569663','#4882cb'][i]}
 })
 for(const {l,x,y,color} of dirs.sort((a,b)=>a.z-b.z)){
  c.strokeStyle=c.fillStyle=color;c.lineWidth=4
  c.beginPath();c.moveTo(82,82);c.lineTo(x,y);c.stroke()
  c.beginPath();c.arc(x,y,16,0,Math.PI*2);c.fill()
  c.fillStyle='white';c.fillText(l,x,y+1)
 }
}
function resize(){
 if(!renderer)return
 const w=main.clientWidth,h=main.clientHeight
 if(!w||!h)return
 renderer.setSize(w,h,false)
 const unit=span/Math.min(w,h*.95)
 camera.left=-w*unit/2;camera.right=-camera.left
 camera.top=h*unit/2;camera.bottom=-camera.top
 camera.updateProjectionMatrix();render()
}
function home(){
 controls?.target.set(0,0,0)
 if(print&&side.length===1)camera.position.set(102,-284,100)
 else camera.position.set(156,-212,186)
 camera.zoom=1
 camera.lookAt(0,0,0)
 controls?.update();resize()
}
try{
 renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio))
 renderer.domElement.id='model'
 main.prepend(renderer.domElement)
 controls=new OrbitControls(camera,renderer.domElement)
 controls.enablePan=true;controls.zoomToCursor=true;controls.minZoom=.42;controls.maxZoom=40
 
 new ResizeObserver(resize).observe(main)
 home()
}catch(e){console.warn(e);renderer=null;$('tools').hidden=true}
function present(){
 mesh.rotation.x=flipped?Math.PI:0
 const z=print?print.bottom:mesh.geometry.boundingBox.min.z
 contact.position.z=z-.02
 grid.position.z=z-.04
 contact.visible=grid.visible&&camera.position.z>0
 render()
}
controls?.addEventListener('change',()=>{if(mesh)present()})
$('home').onclick=home
$('grid').onclick=()=>{$('grid').setAttribute('aria-pressed',String(grid.visible=!grid.visible));if(mesh)present()}
$('flip').onclick=()=>{
 flipped=!flipped
 syncFace()
 if(mesh){appearance.apply(mesh);present()}
}
for(const [id,k] of [['in',1.22],['out',1/1.22]])$(id).onclick=()=>{camera.zoom=T.MathUtils.clamp(camera.zoom*k,.42,40);resize()}

const group=type=>Object.hasOwn(floors,type)?'floor':type
const appearance=appearancePanel(textures,()=>{
 if(mesh){appearance.apply(mesh);render()}
})
let p
function setSingle(single){
 $('sides').setAttribute('aria-checked',String(!single))
 p.single=single
 remember('single',single)
 if(p.type in floors)selectType(p.type)
}
$('sides').onclick=()=>setSingle(!p.single)
for(const button of document.querySelectorAll('[data-side]')){
 button.onclick=()=>setSingle(button.dataset.side==='0')
}
function chooseType(type){
 track('tile',type)
 if(!print&&flipped&&Object.hasOwn(floors,type)){
  p.back=type
  syncFace()
  settings();update()
 }else selectType(type)
}
function syncFace(snapshot){
 const key=flipped?p.back:p.type
 for(const el of document.querySelectorAll('#library button'))el.setAttribute('aria-current',String(el.dataset.type===key))
 $('flip').setAttribute('aria-pressed',String(flipped))
 $('name').textContent=names[key]+(flipped?' · Reverse':'')
 appearance.restore(p.type,!p.single&&p.type in floors?p.back:null,flipped,snapshot,p.style)
}
function selectType(type,reset=false,snapshot){
 if(print)leavePrint()
 p=tileSettings(type,{floors,pillars},reset?{}:saved[group(type)])
 if(reset&&type in floors){
  $('sides').setAttribute('aria-checked','true')
  remember('single',false)
 }
 p.single=$('sides').getAttribute('aria-checked')==='false'
 flipped=false
 $('flip').hidden=!(type in floors)||Boolean(p.single)
 syncFace(snapshot)
 settings();update(true)
}
$('reset').onclick=()=>selectType(p.type,true)
function usesMaps(){return p.type in maps||(!p.single&&p.back in maps)}
function hasRelief(){return p.type!=='flat'||(!p.single&&p.back!=='flat')}
function settings(){
 $('paint').hidden=p.type==='plate'
 $('paintHelp').textContent=(p.type in floors?'Paint follows the visible face. ':'Grid connections stay in filament color. ')+'Paint stays out of the STL and print preview.'
 remember('active',p.type)
 remember(group(p.type),p)
 const section=(name,body)=>'<section><h3>'+name+'</h3>'+body+'</section>'
 const btn=(title,key,k,symbol,disabled)=>'<button aria-label="'+title+'" title="'+title+'" data-key="'+key+'" data-step="'+k+'" '+(disabled?'disabled':'')+'>'+icon(symbol)+'</button>'
 const ranges=limits(p.type)
 if(p.connector==='clip')ranges.straight.min=minWall
 function step(label,key){
  const {min,max,step:k}=ranges[key]
  return '<div class="row">'+label+'<div class="step">'+btn('Decrease '+label,key,-k,'Minus',p[key]<=min)+p[key]+btn('Increase '+label,key,k,'Plus',p[key]>=max)+'</div></div>'
 }
 const options={}
 function pick(label,key,list){
  options[key]=list
  return '<label>'+label+'<select data-key="'+key+'"></select>'+icon('ChevronDown')+'</label>'
 }
 const floor=p.type in floors,plate=p.type==='plate'
 let html=''
 if(floor||plate)html+=section('Grid size',step('Width','width')+step('Depth','depth'))
 if(floor){
  let body=p.single?'':pick('Reverse face','back',floors)
  if(usesMaps())body+=step('XY scale (×)','scale')
  if(hasRelief())body+=step('Vertical scale (×)','verticalScale')
  if([p.type,p.single?'flat':p.back].some(t=>!['flat','squares'].includes(t)))body+=step('Seed','seed')
  if(hasRelief())body+='<p class="map-help">'+(usesMaps()?'XY scale changes feature size. Seed moves the crop. ':'')+'Vertical scale changes relief depth'+(p.single?'':' on both faces')+' up to 3 mm. Tile height stays at 7 mm.</p>'
  if(body)html+=section('Surface',body)
 }else if(plate){
  html+=section('Profile',step('Straight wall (mm)','straight')+pick('Grid edges','connector',{plain:'Plain',clip:'Clip slots'}))
  if(p.connector==='clip')html+=section('Grid connectors',
   '<p class="map-help">Align two slotted grids upside down. Press clips over both rails near each end of the seam. Use one for a single cell. Minimum straight wall '+minWall+' mm.</p>'+
   '<button class="primary" id="clipSTL">'+icon('Download')+'Connector STL</button>'+
   '<p class="map-help">Print the U flat as supplied. Test one joint before printing a set.</p>')
 }
 else html+=section('Structure',(p.type==='pillar'?pick('Pillar style','style',pillars):'')+(p.type==='stalagmite'?step('Height (mm)','rise'):step('Rise (units)','rise')))
 $('settings').innerHTML=html
 if($('clipSTL'))$('clipSTL').onclick=downloadClip
 for(const el of document.querySelectorAll('[data-key]')){
  if(el.tagName==='SELECT'){
   const key=el.dataset.key
   for(const [id,title] of Object.entries(options[key]))el.add(new Option(title,id,false,id===p[key]))
  }
  function change(){
   const key=el.dataset.key
   if(el.tagName==='SELECT')p[key]=el.value
   else p[key]+=Number(el.dataset.step)
   if(key==='connector'&&p.connector==='clip')p.straight=Math.max(minWall,p.straight)
   if(key==='style')syncFace()
   if(key==='back'){
    track('tile',p.back)
    if(Object.hasOwn(maps,p.back))recordUse(p.back)
    syncFace()
   }
   settings();update()
   const selector=el.title?'[aria-label="'+el.title+'"]':'select[data-key="'+key+'"]'
   document.querySelector(selector)?.focus({preventScroll:true})
  }
  if(el.tagName==='SELECT')el.onchange=change
  else el.onclick=change
 }
}
function downloadClip(){
 const mesh=new T.Mesh(clipGeometry())
 const data=new STLExporter().parse(mesh,{binary:true})
 mesh.geometry.dispose()
 mesh.material.dispose()
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([data],{type:'model/stl'}))
 link.download='FinityForge-grid-clip.stl'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
async function update(reset){
 const v=++version, floor=p.type in floors,plate=p.type==='plate'
 const w=floor||plate?p.width:1,d=floor||plate?p.depth:p.type==='stairs'?2:1
 $('size').textContent=w+' × '+d+ (w*d===1?' grid unit':' grid units')
 $('saveTile').disabled=$('save').disabled=true
 $('notice').textContent=''
 try{
  if(floor&&usesMaps())$('notice').textContent='Loading texture…'
  const next=await designMesh(p)
  const g=next.geometry
  if(v!==version){g.dispose();next.material.dispose();return}
  $('notice').textContent=''
  const b=g.boundingBox.getSize(new T.Vector3())
  $('dims').innerHTML=['Width','Depth','Height'].map((l,i)=>'<div class="row">'+l+'<b>'+Number(b.getComponent(i).toFixed(2))+' mm</b></div>').join('')
  if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose()}
  mesh=next
  scene.add(mesh)
  appearance.apply(mesh)
  span=Math.max(b.x+b.y*.74,b.y+b.x*.74,b.z*1.72+(b.x+b.y)*.45)
  ctx.clearRect(0,0,512,512)
  ctx.fillStyle='#252321'
  for(const [blur,opacity] of [[22,.29],[6,.2]]){
   ctx.filter='blur('+blur+'px)';ctx.globalAlpha=opacity
   if(plate){ctx.strokeStyle='#252321';ctx.lineWidth=6
    for(let i=0;i<w;i++)for(let j=0;j<d;j++)ctx.strokeRect(80+i*352/w,80+j*352/d,352/w,352/d)
   }else ctx.fillRect(85,77,350,350)
  }
  texture.needsUpdate=true
  contact.scale.set(b.x*1.44,b.y*1.44,1)
  if(reset)home()
  present();resize()
  if(!renderer)$('notice').textContent='WebGL unavailable. STL downloads still work.'
  $('saveTile').disabled=$('save').disabled=false
 }catch(e){if(v!==version)return;track('error-model');console.error(e);$('notice').textContent='Could not load this model. Try resetting.'}
}
for(const [id,title] of Object.entries(orientations)){
 const btn=document.createElement('button')
 btn.textContent=id.length===1?'Side '+id:id
 btn.title=title
 btn.dataset.bed=id
 btn.onclick=()=>place(id)
 $('orientations').append(btn)
}
const panel=processingPanel({current:()=>print,render,hasRenderer:Boolean(renderer)})
function clearPreview(){
 panel.cancel()
 if(print){scene.remove(print.object);print.dispose();print=null}
}
const support=$('kofi').cloneNode(true)
support.id='printSupport'
support.lastChild.textContent='Support FinityForge on Ko-fi'
$('printActions').append(support)
for(const link of [support,$('kofi')])link.addEventListener('click',()=>track('kofi-click'))
function enterPrint(){
 track('print-open')
 oldView={span,scale:contact.scale.clone(),camera:camera.position.clone(),target:controls?.target.clone(),zoom:camera.zoom,size:$('size').textContent}
 document.body.classList.add('printing')
 $('editor').hidden=true
 $('processing').hidden=false
 $('processing').scrollTop=0
 $('flip').hidden=true
 $('save').innerHTML=icon('Download')+'Download STL'
 $('printActions').append($('save'))
 mesh.visible=false
 const key=group(p.type)
 place(bedFor(key,saved['bed-'+key]))
}
function leavePrint(){
 clearPreview()
 document.body.classList.remove('printing')
 $('editor').hidden=false
 $('processing').hidden=true
 $('flip').hidden=!(p.type in floors)||p.single
 $('save').innerHTML=icon('Printer')+'Prepare Print'
 $('privacy').after($('save'))
 $('notice').textContent=''
 $('size').textContent=oldView.size
 mesh.visible=true
 span=oldView.span
 contact.scale.copy(oldView.scale)
 camera.position.copy(oldView.camera);camera.zoom=oldView.zoom
 if(controls){controls.target.copy(oldView.target);controls.update()}
 present();resize()
}
function place(id){
 clearPreview()
 side=id
 remember('bed-'+group(p.type),id)
 for(const b of $('orientations').children)b.setAttribute('aria-pressed',String(b.dataset.bed===id))
 const face=id==='F1'?names[p.type]:p.single?'Smooth':names[p.back]
 $('orientationHint').textContent=p.type in floors&&id.length>1?face+' against the bed':orientations[id]
 print=preview(mesh,id)
 scene.add(print.object)
 const {x,y,z}=print.size
 $('size').textContent='Print preview · '+(id.length===1?'Side '+id:id)
 $('printHeight').textContent=Number(z.toFixed(2))+' mm'
 contact.scale.set(x*1.44,y*1.44,1)
 span=Math.max(x+y*.74,y+x*.74,z*1.72+(x+y)*.45)
 if(id.length===1)span=Math.max(1.48*x+.54*y,1.52*z+.52*y+.22*x)
 home();present();panel.start()
}
$('edit').onclick=leavePrint
$('save').onclick=()=>{
 if(!print){enterPrint();return}
 const obj=new T.Mesh(mesh.geometry)
 orient(obj,side)
 obj.position.z=-new T.Box3().setFromObject(obj,true).min.z
 obj.updateMatrixWorld()
 const data=new STLExporter().parse(obj,{binary:true})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([data],{type:'model/stl'}))
 const surface=p.single?'single':p.back+'-double'
 const tag=p.type in floors?p.type+'-'+surface+'-'+p.width+'x'+p.depth+'-seed'+p.seed+(usesMaps()?'-scale'+p.scale:''):p.type==='plate'?'plate-'+p.width+'x'+p.depth+'-'+p.straight+'mm'+(p.connector==='clip'?'-slots':''):(p.type==='pillar'?p.style+'-pillar':p.type)+'-'+p.rise
 const zTag=p.type in floors&&hasRelief()&&p.verticalScale!==1?'-z'+p.verticalScale:''
 link.download='FinityForge-'+tag+zTag+'-bed'+side+'.stl'
 link.click()
 track('download',1)
 if(Object.hasOwn(floors,p.type))trackTiles(1)
 track('orientation',side)
 if(p.type in floors)track(p.single?'single-sided':'double-sided')
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('sides').setAttribute('aria-checked',String(saved.single!==true))
textures.restore().finally(()=>{
 collection=library({names,floors,pillars,
  exitPrint:()=>{if(print)leavePrint()},
  current:()=>({design:p,mesh,...appearance.snapshot()}),
  open:tile=>{
   const design=tile.design
   remember(group(design.type),{...design})
   if(design.type in floors){
    remember('single',design.single)
    $('sides').setAttribute('aria-checked',String(!design.single))
   }
   selectType(design.type,false,tile)
  }
 })
 refreshShortcuts()
 if(!p)selectType(typeof saved.active==='string'&&Object.hasOwn(names,saved.active)?saved.active:'cobble')
})
