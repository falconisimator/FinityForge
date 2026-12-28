import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {STLExporter} from 'three/examples/jsm/exporters/STLExporter.js'
import {Download,Plus,Minus,Scan,Grid2x2,FlipVertical2,RotateCcw,ChevronDown,ExternalLink} from 'lucide'
import {maps,prepareMaps,floors as original,pillars,build,feature} from './geometry.js'
import thumbs from './thumbs.js'

const $=id=>document.getElementById(id)
function icon(name){
 const data={Download,Plus,Minus,Scan,Grid2x2,FlipVertical2,RotateCcw,ChevronDown,ExternalLink}[name]
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+data.map(([tag,o])=>'<'+tag+' '+Object.entries(o).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
}
document.querySelectorAll('i').forEach(el=>el.outerHTML=el.dataset.i==='Github'?'GitHub '+icon('ExternalLink'):icon(el.dataset.i))
document.querySelectorAll('button[title]').forEach(el=>el.setAttribute('aria-label',el.title))
const floors={...original,...maps}
const categories={'Floors':original,'ambientCG':maps,'Structures':{pillar:'Stone pillar',stalagmite:'Stalagmite',ladder:'Ladder',stairs:'Staircase'},'Foundation':{plate:'Baseplate'}}
const names=Object.assign({},...Object.values(categories))
for(const [group,list] of Object.entries(categories)){
 $('library').insertAdjacentHTML('beforeend','<h3>'+group+'</h3>')
 for(const [key,name] of Object.entries(list)){
  const b=document.createElement('button')
  b.dataset.type=key
  b.innerHTML='<img alt="" src="'+thumbs[key]+'">'+name
  b.onclick=()=>selectType(key)
  $('library').append(b)
 }
}
const main=document.querySelector('main')
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,1200)
camera.up.set(0,0,1)
let renderer,controls,mesh,span=80,version=0,flipped=false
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
 camera.position.set(156,-212,186)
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
 controls.enablePan=false;controls.minZoom=.42;controls.maxZoom=6
 
 new ResizeObserver(resize).observe(main)
 home()
}catch(e){console.warn(e);renderer=null;$('tools').hidden=true}
function present(){
 mesh.rotation.x=flipped?Math.PI:0
 const z=mesh.geometry.boundingBox.min.z
 contact.position.z=z-.02
 grid.position.z=z-.04
 contact.visible=grid.visible&&camera.position.z>0
 render()
}
controls?.addEventListener('change',()=>{if(mesh)present()})
$('home').onclick=home
$('grid').onclick=()=>{$('grid').setAttribute('aria-pressed',String(grid.visible=!grid.visible));if(mesh)present()}
$('flip').onclick=()=>{$('flip').setAttribute('aria-pressed',String(flipped=!flipped));if(mesh)present()}
for(const [id,k] of [['in',1.22],['out',1/1.22]])$(id).onclick=()=>{camera.zoom=T.MathUtils.clamp(camera.zoom*k,.42,6);resize()}

let p
function selectType(type,reset=false){
 const sameGroup=type in floors&&p?.type in floors&&!reset
 p=sameGroup?{...p,type}:{type,width:type==='plate'?4:2,depth:type==='plate'?4:2,back:'flat',seed:1,scale:1,straight:4,style:'pillar',rise:type==='stalagmite'?36:1.75}
 document.querySelectorAll('nav button').forEach(el=>el.setAttribute('aria-current',el.dataset.type===type))
 flipped=false;$('flip').setAttribute('aria-pressed','false')
 $('flip').hidden=!(type in floors)||Boolean(p.single)
 $('name').textContent=names[type]
 settings();update(true)
}
$('reset').onclick=()=>selectType(p.type,true)
function usesMaps(){return p.type in maps||(!p.single&&p.back in maps)}
function settings(){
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
 if(floor)html+=section('Tile type','<div class="sides" role="group" aria-label="Tile type">'+
  ['Single-sided','Double-sided'].map((name,i)=>'<button data-side="'+i+'" aria-pressed="'+(Boolean(p.single)===(i===0))+'">'+name+'</button>').join('')+'</div>')
 if(floor||plate)html+=section('Grid size',step('Width','width',1,plate?10:4)+step('Depth','depth',1,plate?10:4))
 if(floor){
  let body=p.single?'':pick('Reverse face','back',floors)
  if(usesMaps())body+=step('Scale (×)','scale',.5,3,.25)
  if([p.type,p.single?'flat':p.back].some(t=>!['flat','squares'].includes(t)))body+=step('Seed','seed',1,99)
  if(usesMaps())body+='<p class="map-help">Larger scales enlarge details. Change the seed to sample a different area.</p>'
  if(body)html+=section('Surface',body)
 }else if(plate)html+=section('Profile',step('Straight wall (mm)','straight',2,8,.5))
 else html+=section('Structure',(p.type==='pillar'?pick('Pillar style','style',pillars):'')+(p.type==='stalagmite'?step('Height (mm)','rise',24,52,2):step('Rise (units)','rise',1,2.5,.25)))
 $('settings').innerHTML=html
 for(const button of document.querySelectorAll('[data-side]'))button.onclick=()=>{
  p.single=button.dataset.side==='0'
  selectType(p.type)
  document.querySelector('[data-side="'+button.dataset.side+'"]').focus({preventScroll:true})
 }
 for(const el of document.querySelectorAll('[data-key]')){
  function change(){
   const key=el.dataset.key
   if(el.tagName==='SELECT')p[key]=el.value
   else p[key]+=Number(el.dataset.step)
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
  mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:0xbab5af,roughness:.95,vertexColors:floor||plate,flatShading:true}))
  scene.add(mesh)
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
$('save').onclick=()=>{
 const obj=new T.Mesh(mesh.geometry)
 if(p.type in floors&&!p.single)obj.rotation.x=Math.PI/2
 if(p.type==='stairs')obj.rotation.y=-Math.PI/2
 obj.updateMatrixWorld()
 obj.position.z=-new T.Box3().setFromObject(obj,true).min.z
 obj.updateMatrixWorld()
 const data=new STLExporter().parse(obj,{binary:true})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([data],{type:'model/stl'}))
 const surface=p.single?'single':p.back+'-double'
 const tag=p.type in floors?p.type+'-'+surface+'-'+p.width+'x'+p.depth+'-seed'+p.seed+(usesMaps()?'-scale'+p.scale:''):p.type==='plate'?'plate-'+p.width+'x'+p.depth+'-'+p.straight+'mm':(p.type==='pillar'?p.style+'-pillar':p.type)+'-'+p.rise
 link.download='FinityForge-'+tag+'.stl'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
selectType('cobble')

