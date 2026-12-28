import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {STLExporter} from 'three/examples/jsm/exporters/STLExporter.js'
import {Printer,Download,Plus,Minus,Scan,Grid2x2,FlipVertical2,RotateCcw,ChevronDown,ExternalLink} from 'lucide'
import {maps,prepareMaps,registerMap,forgetMap,floors as original,pillars,build,feature} from './geometry.js'
import {textureBrowser} from './textures.js'
import thumbs from './thumbs.js'
import {preview,orient,orientations} from './preview.js'
import {paintFloor} from './paint.js'

const $=id=>document.getElementById(id)
function icon(name){
 const data={Printer,Download,Plus,Minus,Scan,Grid2x2,FlipVertical2,RotateCcw,ChevronDown,ExternalLink}[name]
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+data.map(([tag,o])=>'<'+tag+' '+Object.entries(o).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
}
document.querySelectorAll('i').forEach(el=>el.outerHTML=el.dataset.i==='Github'?'GitHub '+icon('ExternalLink'):icon(el.dataset.i))
document.querySelectorAll('button[title]').forEach(el=>el.setAttribute('aria-label',el.title))
const floors={...original,...maps}
const categories={'Floors':original,'ambientCG':maps,'Structures':{pillar:'Stone pillar',stalagmite:'Stalagmite',ladder:'Ladder',stairs:'Staircase'},'Foundation':{plate:'Baseplate'}}
const names=Object.assign({},...Object.values(categories))
const presets=Object.entries(maps).map(([key,title])=>({key,title,id:key,thumbnail:thumbs[key],preset:true}))
const shortcuts=document.createElement('div')
shortcuts.id='topTextures'
shortcuts.setAttribute('role','group')
shortcuts.setAttribute('aria-label','Most used textures')
const browse=document.createElement('button')
browse.id='browse'
browse.textContent='Search ambientCG'
for(const [group,list] of Object.entries(categories)){
 $('library').insertAdjacentHTML('beforeend','<h3>'+group+'</h3>')
 if(list===maps){
  $('library').append(shortcuts,browse)
  continue
 }
 for(const [key,name] of Object.entries(list)){
  const b=document.createElement('button')
  b.dataset.type=key
  b.innerHTML='<img alt="" src="'+thumbs[key]+'">'+name
  b.onclick=()=>selectType(key)
  $('library').append(b)
 }
}
const thumbnails=new Map(presets.map(item=>[item.key,item.thumbnail]))
function refreshShortcuts(){
 const usage=key=>saved['usage-'+key]
 const top=[...thumbnails.keys()].sort((a,b)=>
  (usage(b)?.count||0)-(usage(a)?.count||0)||(usage(b)?.last||0)-(usage(a)?.last||0)
 ).slice(0,3)
 shortcuts.replaceChildren(...top.map(key=>{
  const b=document.createElement('button'),img=new Image(),label=document.createElement('span')
  b.dataset.type=key
  b.title=label.textContent=names[key]
  b.setAttribute('aria-current',String(p?.type===key))
  img.src=thumbnails.get(key);img.alt=''
  b.append(img,label)
  b.onclick=()=>chooseTexture(key)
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
 selectType(key)
}
const textures=textureBrowser({
 presets,select:chooseTexture,
 register({key,title,thumbnail},loader){
  registerMap(key,title,loader)
  floors[key]=names[key]=title
  thumbnails.set(key,thumbnail)
 },
 remove({key}){
  forgetMap(key)
  delete saved['paint-'+key]
  delete saved['palette-'+key]
  delete saved['filament-'+key]
  delete floors[key];delete names[key]
  thumbnails.delete(key)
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
let print=null,side='1',oldView,timer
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
$('flip').onclick=()=>{$('flip').setAttribute('aria-pressed',String(flipped=!flipped));if(mesh)present()}
for(const [id,k] of [['in',1.22],['out',1/1.22]])$(id).onclick=()=>{camera.zoom=T.MathUtils.clamp(camera.zoom*k,.42,40);resize()}

// Keep only small design parameters, never meshes or preview buffers.
const storageKey='finityforge.settings.v1'
let saved={}
try{
 const data=JSON.parse(localStorage.getItem(storageKey))
 if(data&&typeof data==='object'&&!Array.isArray(data))saved=data
}catch{}
function remember(key,value){
 saved[key]=value
 try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}
}
const group=type=>Object.hasOwn(floors,type)?'floor':type
const paint={enabled:saved.paint?.enabled===true}
const validColor=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v)
if(validColor(saved.filament))$('defaultFilament').value=saved.filament
function syncFilament(){
 const override=saved['filament-'+p.type]
 $('tileFilament').value=validColor(override)?override:$('defaultFilament').value
 $('inheritFilament').hidden=!validColor(override)
}
function setFilament(key,color){
 remember(key,color)
 syncFilament()
 updatePaint()
}
$('defaultFilament').oninput=()=>setFilament('filament',$('defaultFilament').value)
$('tileFilament').oninput=()=>setFilament('filament-'+p.type,$('tileFilament').value)
$('inheritFilament').onclick=()=>setFilament('filament-'+p.type,undefined)
const lastFloor=saved.floor?.type
if(typeof lastFloor==='string'&&validColor(saved.paint?.base)){
 remember('paint-'+lastFloor,saved.paint)
 remember('paint',{enabled:paint.enabled})
}
let paletteRequest
async function suggestColors(){
 paletteRequest?.abort()
 const key=p.type
 const visible=paint.enabled&&key in maps&&textures.hasSource(key)
 $('palette').hidden=!visible
 $('applyPalette').hidden=true
 if(!visible)return
 paletteRequest=new AbortController()
 const {signal}=paletteRequest
 $('paletteStatus').textContent='Sampling texture colors…'
 try{
  const cacheKey='palette-'+key
  const pair=saved[cacheKey]||await textures.suggest(key,signal)
  if(signal.aborted)return
  if(!validColor(pair?.base)||!validColor(pair?.dry))throw Error()
  if(!saved[cacheKey])remember(cacheKey,pair)
  $('paletteStatus').textContent=''
  $('baseSwatch').style.backgroundColor=pair.base
  $('drySwatch').style.backgroundColor=pair.dry
  $('applyPalette').hidden=false
  $('applyPalette').onclick=()=>{
   $('base').value=pair.base
   $('dry').value=pair.dry
   savePaint()
  }
 }catch{
  if(!signal.aborted)$('paletteStatus').textContent='Texture colors unavailable. Choose colors below.'
 }
}
function restorePaint(){
 const preset=saved['paint-'+p.type]
 for(const id of ['base','dry'])$(id).value=validColor(preset?.[id])?preset[id]:$(id).defaultValue
 const coverage=preset?.coverage
 $('amount').value=Number.isInteger(coverage)&&coverage>=0&&coverage<=100?coverage:$('amount').defaultValue
 updatePaint(false)
 suggestColors()
}
function updatePaint(redraw=true){
 paint.base=$('base').value
 paint.dry=$('dry').value
 paint.coverage=$('amount').valueAsNumber
 $('coverage').textContent=paint.coverage+'%'
 $('paintToggle').setAttribute('aria-checked',String(paint.enabled))
 $('paintControls').hidden=!paint.enabled
 if(redraw&&mesh){paintFloor(mesh,paint,$('tileFilament').value);render()}
}
function savePaint(){
 updatePaint()
 remember('paint-'+p.type,{base:paint.base,dry:paint.dry,coverage:paint.coverage})
}
$('paintToggle').onclick=()=>{
 paint.enabled=!paint.enabled
 remember('paint',{enabled:paint.enabled})
 updatePaint()
 suggestColors()
}
for(const id of ['base','dry','amount'])$(id).oninput=savePaint
function tileSettings(type,reset){
 const t=reset?{}:saved[group(type)]||{},plate=type==='plate',rock=type==='stalagmite'
 const number=(key,min,max,step,fallback)=>{
  const v=t[key]
  return Number.isFinite(v)&&v>=min&&v<=max&&Number.isInteger((v-min)/step)?v:fallback
 }
 return {type,width:number('width',1,plate?10:4,1,plate?4:2),depth:number('depth',1,plate?10:4,1,plate?4:2),
  back:typeof t.back==='string'&&Object.hasOwn(floors,t.back)?t.back:'flat',
  seed:number('seed',1,99,1,1),scale:number('scale',.5,3,.25,1),straight:number('straight',2,8,.5,4),
  verticalScale:number('verticalScale',.25,2,.25,1),
  style:typeof t.style==='string'&&Object.hasOwn(pillars,t.style)?t.style:'pillar',
  rise:rock?number('rise',24,52,2,36):number('rise',1,2.5,.25,1.75)}
}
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
function selectType(type,reset=false){
 if(print)leavePrint()
 p=tileSettings(type,reset)
 if(reset&&type in floors){
  $('sides').setAttribute('aria-checked','true')
  remember('single',false)
 }
 p.single=$('sides').getAttribute('aria-checked')==='false'
 document.querySelectorAll('#library button').forEach(el=>el.setAttribute('aria-current',el.dataset.type===type))
 flipped=false;$('flip').setAttribute('aria-pressed','false')
 $('flip').hidden=!(type in floors)||Boolean(p.single)
 $('name').textContent=names[type]
 syncFilament()
 restorePaint()
 settings();update(true)
}
$('reset').onclick=()=>selectType(p.type,true)
function usesMaps(){return p.type in maps||(!p.single&&p.back in maps)}
function hasRelief(){return p.type!=='flat'||(!p.single&&p.back!=='flat')}
function settings(){
 $('paint').hidden=!(p.type in floors)
 remember('active',p.type)
 remember(group(p.type),p)
 const section=(name,body)=>'<section><h3>'+name+'</h3>'+body+'</section>'
 const btn=(title,key,k,symbol,disabled)=>'<button aria-label="'+title+'" title="'+title+'" data-key="'+key+'" data-step="'+k+'" '+(disabled?'disabled':'')+'>'+icon(symbol)+'</button>'
 function step(label,key,min,max,k=1){
  return '<div class="row">'+label+'<div class="step">'+btn('Decrease '+label,key,-k,'Minus',p[key]<=min)+p[key]+btn('Increase '+label,key,k,'Plus',p[key]>=max)+'</div></div>'
 }
 function pick(label,key,list){
  return '<label>'+label+'<select data-key="'+key+'">'+Object.entries(list).map(([id,name])=>'<option value="'+id+'" '+(id===p[key]?'selected':'')+'>'+name+'</option>').join('')+'</select>'+icon('ChevronDown')+'</label>'
 }
 const floor=p.type in floors,plate=p.type==='plate'
 let html=''
 if(floor||plate)html+=section('Grid size',step('Width','width',1,plate?10:4)+step('Depth','depth',1,plate?10:4))
 if(floor){
  let body=p.single?'':pick('Reverse face','back',floors)
  if(usesMaps())body+=step('XY scale (×)','scale',.5,3,.25)
  if(hasRelief())body+=step('Vertical scale (×)','verticalScale',.25,2,.25)
  if([p.type,p.single?'flat':p.back].some(t=>!['flat','squares'].includes(t)))body+=step('Seed','seed',1,99)
  if(hasRelief())body+='<p class="map-help">'+(usesMaps()?'XY scale changes feature size. Seed moves the crop. ':'')+'Vertical scale changes relief depth'+(p.single?'':' on both faces')+' up to 3 mm. Tile height stays at 7 mm.</p>'
  if(body)html+=section('Surface',body)
 }else if(plate)html+=section('Profile',step('Straight wall (mm)','straight',2,8,.5))
 else html+=section('Structure',(p.type==='pillar'?pick('Pillar style','style',pillars):'')+(p.type==='stalagmite'?step('Height (mm)','rise',24,52,2):step('Rise (units)','rise',1,2.5,.25)))
 $('settings').innerHTML=html
 for(const el of document.querySelectorAll('[data-key]')){
  function change(){
   const key=el.dataset.key
   if(el.tagName==='SELECT')p[key]=el.value
   else p[key]+=Number(el.dataset.step)
   if(key==='back'&&thumbnails.has(p.back))recordUse(p.back)
   settings();update()
   document.querySelector('[aria-label="'+el.title+'"]')?.focus({preventScroll:true})
  }
  if(el.tagName==='SELECT')el.onchange=change
  else el.onclick=change
 }
}
async function update(reset){
 const v=++version, floor=p.type in floors,plate=p.type==='plate'
 const w=floor||plate?p.width:1,d=floor||plate?p.depth:p.type==='stairs'?2:1
 $('size').textContent=w+' × '+d+ (w*d===1?' grid unit':' grid units')
 $('save').disabled=true
 $('notice').textContent=''
 try{
  if(floor&&usesMaps()){
   $('notice').textContent='Loading texture…'
   await prepareMaps(p.single?{type:p.type}:p)
   if(v!==version)return
   $('notice').textContent=''
  }
  const g=floor||plate?build(p):await feature(p)
  if(v!==version){g.dispose();return}
  g.center();g.computeVertexNormals()
  const b=g.boundingBox.getSize(new T.Vector3())
  $('dims').innerHTML=['Width','Depth','Height'].map((l,i)=>'<div class="row">'+l+'<b>'+Number(b.getComponent(i).toFixed(2))+' mm</b></div>').join('')
  if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose()}
  mesh=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.95,vertexColors:floor||plate,flatShading:true}))
  scene.add(mesh)
  paintFloor(mesh,paint,$('tileFilament').value)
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
  $('save').disabled=false
 }catch(e){if(v!==version)return;console.error(e);$('notice').textContent='Could not load this model. Try resetting.'}
}
for(const [id,title] of Object.entries(orientations)){
 const btn=document.createElement('button')
 btn.textContent=id.length===1?'Side '+id:id
 btn.title=title
 btn.dataset.bed=id
 btn.onclick=()=>place(id)
 $('orientations').append(btn)
}
function clearPreview(){
 clearTimeout(timer)
 if(print){scene.remove(print.object);print.dispose();print=null}
}
const support=$('kofi').cloneNode(true)
support.id='printSupport'
support.lastChild.textContent='Support FinityForge on Ko-fi'
$('printActions').append(support)
function enterPrint(){
 oldView={span,scale:contact.scale.clone(),camera:camera.position.clone(),target:controls?.target.clone(),zoom:camera.zoom,size:$('size').textContent}
 document.body.classList.add('printing')
 $('editor').hidden=true
 $('processing').hidden=false
 $('processing').scrollTop=0
 $('flip').hidden=true
 $('save').innerHTML=icon('Download')+'Download STL'
 $('printActions').append($('save'))
 mesh.visible=false
 const bed=saved['bed-'+group(p.type)]
 place(typeof bed==='string'&&Object.hasOwn(orientations,bed)?bed:p.type in floors?'1':p.type==='stairs'?'4':'F2')
 $(metric).click()
}
function leavePrint(){
 clearPreview()
 document.body.classList.remove('printing')
 $('editor').hidden=false
 $('processing').hidden=true
 $('flip').hidden=!(p.type in floors)||p.single
 $('save').innerHTML=icon('Printer')+'Prepare Print'
 $('kofi').after($('save'))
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
 applyMetric()
 scene.add(print.object)
 const {x,y,z}=print.size
 $('size').textContent='Print preview · '+(id.length===1?'Side '+id:id)
 $('printHeight').textContent=Number(z.toFixed(2))+' mm'
 contact.scale.set(x*1.44,y*1.44,1)
 span=Math.max(x+y*.74,y+x*.74,z*1.72+(x+y)*.45)
 if(id.length===1)span=Math.max(1.48*x+.54*y,1.52*z+.52*y+.22*x)
 home();present();analyze(true)
}
let stats
function showLayers(on){
 $('modelMode').setAttribute('aria-pressed',String(!on))
 $('layersMode').setAttribute('aria-pressed',String(on))
 print.setLayers(on)
 $('weak').textContent=(on?stats.layerWeak:stats.weak).toFixed(1)+'%'
 $('radius').textContent=on?'Outer loop only · Corner radius ≈ '+Number((stats.width/2).toFixed(4))+' mm.':'Original STL geometry.'
 $('notice').textContent=!renderer?'WebGL is required for the heatmap.':on&&stats.empty?
  'No outer loop in '+stats.empty+' preview layer'+(stats.empty===1?'':'s')+' at this width.':''
 render()
}
$('modelMode').onclick=()=>{remember('model',true);showLayers(false)}
$('layersMode').onclick=()=>{remember('model',false);showLayers(true)}
function analyze(newOrientation=false){
 const fraction=newOrientation===true?1:Number($('cut').value)/Number($('cut').max)
 clearTimeout(timer)
 print.stop()
 const nozzle=$('nozzle').valueAsNumber,layer=$('layer').valueAsNumber
 const line=$('lineWidth'),width=line.value?line.valueAsNumber:nozzle
 line.placeholder=nozzle?'Auto '+nozzle:'Auto'
 const error=!$('nozzle').validity.valid||!nozzle?'Enter a nozzle size from 0.1 to 2 mm.':
  !line.validity.valid?'Enter an extrusion width from 0.05 to 4 mm or leave blank for Auto.':
  !$('layer').validity.valid||!layer||layer>nozzle?'Enter a layer height from 0.04 to '+Math.min(nozzle,1)+' mm.':''
 $('problem').textContent=error
 $('analysis').hidden=true
 $('worst').hidden=true
 $('notice').textContent=error?'Check print settings':'Analyzing layers…'
 print.object.visible=false
 render()
 if(error)return
 remember('print',{nozzle,layer,lineWidth:line.value?width:null})
 const fail=()=>{$('notice').textContent='Preview unavailable. Try changing the print settings.'}
 timer=setTimeout(()=>{
  try{
   print.analyze(nozzle,layer,width,({layers,weak,printed})=>{
    stats={weak,width,layerWeak:printed.weak,empty:printed.empty,runs:printed.runs}
    $('analysis').hidden=false
    $('cut').max=layers
    $('cut').value=Math.max(1,Math.round(layers*fraction))
    showLayers($('layersMode').getAttribute('aria-pressed')==='true')
    bridgeSummary()
    print.object.visible=true
    $('cut').oninput()
   },fail,percent=>{$('notice').textContent='Building layers… '+percent+'%'})
  }catch(e){console.error(e);fail()}
 },100)
}
$('nozzle').oninput=$('layer').oninput=$('lineWidth').oninput=analyze
let metric=['angle','shift','bridge'].includes(saved.metric)?saved.metric:'angle'
function limit(id){return $(id).validity.valid?$(id).valueAsNumber:Number($(id).defaultValue)}
function applyMetric(){
 print.setShift(metric==='shift')
 print.setBridge(metric==='bridge',limit('spanLimit'),limit('leverLimit'))
}
function bridgeSummary(){
 if(metric!=='bridge'||$('analysis').hidden)return
 const spanLimit=limit('spanLimit'),leverLimit=limit('leverLimit')
 let longest=0,reach=0,loose=0,peak=0,at=0
 stats.runs.forEach(({span,lever,loose:count},i)=>{
  longest=Math.max(longest,span)
  reach=Math.max(reach,lever)
  loose+=count
  const score=count?Infinity:Math.max(span/spanLimit,lever/leverLimit)
  if(score>peak){peak=score;at=i+1}
 })
 $('longest').textContent=longest.toFixed(2)+' mm'
 $('reach').textContent=reach.toFixed(2)+' mm'
 $('loose').textContent=loose
 $('worst').hidden=!at
 $('worst').textContent='Inspect layer '+at
 $('worst').onclick=()=>{$('cut').value=at;$('cut').oninput()}
}
for(const btn of $('metrics').children)btn.onclick=()=>{
 metric=btn.id
 remember('metric',metric)
 for(const b of $('metrics').children){
  b.setAttribute('aria-pressed',String(b===btn))
  $(b.id+'Key').hidden=b!==btn
 }
 const bridge=metric==='bridge'
 $('overlapInfo').hidden=bridge
 $('bridgeInfo').hidden=!bridge
 $('viewMode').hidden=bridge
 applyMetric()
 if(bridge){
  if($('analysis').hidden){
   $('layersMode').setAttribute('aria-pressed','true')
   $('modelMode').setAttribute('aria-pressed','false')
  }else showLayers(true)
  bridgeSummary()
 }
 render()
}
for(const field of [$('spanLimit'),$('leverLimit')]){
 field.oninput=()=>{
  if(field.validity.valid)remember(field.id,field.valueAsNumber)
  applyMetric();bridgeSummary();render()
 }
 field.onchange=()=>{if(!field.validity.valid){field.value=field.defaultValue;field.oninput()}}
}
$('cut').oninput=()=>{
 const l=Number($('cut').value),max=Number($('cut').max)
 $('layerCount').textContent=l+' / '+max
 print.clip(l,l===max);render()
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
 const tag=p.type in floors?p.type+'-'+surface+'-'+p.width+'x'+p.depth+'-seed'+p.seed+(usesMaps()?'-scale'+p.scale:''):p.type==='plate'?'plate-'+p.width+'x'+p.depth+'-'+p.straight+'mm':(p.type==='pillar'?p.style+'-pillar':p.type)+'-'+p.rise
 const zTag=p.type in floors&&hasRelief()&&p.verticalScale!==1?'-z'+p.verticalScale:''
 link.download='FinityForge-'+tag+zTag+'-bed'+side+'.stl'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
for(const id of ['nozzle','layer','lineWidth','spanLimit','leverLimit']){
 const field=$(id),value=id.endsWith('Limit')?saved[id]:saved.print?.[id]
 if(Number.isFinite(value)&&value>=Number(field.min)&&value<=Number(field.max))field.value=value
}
if($('layer').valueAsNumber>$('nozzle').valueAsNumber){
 for(const id of ['layer','nozzle'])$(id).value=$(id).defaultValue
}
if(saved.model===true&&metric!=='bridge'){
 $('modelMode').setAttribute('aria-pressed','true')
 $('layersMode').setAttribute('aria-pressed','false')
}
$('sides').setAttribute('aria-checked',String(saved.single!==true))
textures.restore().finally(()=>{
 refreshShortcuts()
 if(!p)selectType(typeof saved.active==='string'&&Object.hasOwn(names,saved.active)?saved.active:'cobble')
})

