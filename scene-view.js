import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {pitch,seat} from './profile.js'
import {designMesh} from './model.js'
import {paintFloor} from './paint.js'

export function sceneView(host,{inspect,click,error,erasing}){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 const canvas=renderer.domElement
 host.append(canvas)
 const world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,2200)
 camera.up.set(0,0,1)
 const controls=new OrbitControls(camera,canvas)
 controls.maxPolarAngle=Math.PI*.46
 controls.minZoom=.5
 controls.maxZoom=12
 const light=new T.DirectionalLight(0xfff8ec,2.52)
 light.position.set(-35,-60,80)
 const pieces=new T.Group()
 const lines=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xb8c1c6}))
 const base=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({color:0xfdfdfd}))
 const cursor=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({transparent:true,opacity:.36,depthTest:false}))
 cursor.visible=false
 cursor.renderOrder=10
 world.add(new T.HemisphereLight(0xfffcf8,0xc0c7d2,1.9),light,base,lines,pieces,cursor)
 const cache=new Map()
 let board,tiles,down,loading=false,active=false,ready
 function render(){
  if(active)renderer.render(world,camera)
 }
 controls.addEventListener('change',render)
 function resize(){
  const w=host.clientWidth,h=host.clientHeight
  if(!active||!w||!h)return
  renderer.setSize(w,h,false)
  const span=Math.max(150,pitch*Math.hypot(board.width,board.depth)+46)
  const unit=span/Math.min(w,h)
  camera.right=w*unit/2;camera.left=-camera.right
  camera.top=h*unit/2;camera.bottom=-camera.top
  camera.updateProjectionMatrix()
  render()
 }
 new ResizeObserver(resize).observe(host)
 function home(top=false){
  controls.target.set(0,0,0)
  camera.position.set(...(top?[0,-.01,650]:[310,-465,590]))
  camera.zoom=1
  controls.update()
  resize()
 }
 function position(mesh,b){
  mesh.position.x=(b.x+(b.w-board.width)/2)*pitch
  mesh.position.y=(b.y+(b.d-board.depth)/2)*pitch
 }
 function draw(){
  pieces.clear()
  for(const item of board.items){
   const source=cache.get(item.id)
   if(!source)continue
   const mesh=new T.Mesh(source.geometry,source.material)
   const z=mesh.geometry.boundingBox.max.z
   mesh.rotation.set(item.flip?Math.PI:0,0,-item.turn*Math.PI/2,'ZYX')
   position(mesh,item)
   mesh.position.z=item.plate?seat-7-z:z-7
   mesh.userData.item=item
   pieces.add(mesh)
  }
  render()
 }
 // One model per distinct saved design. Serialize map loads because the
 // surface sampler evicts local pixels that are no longer in use.
 async function load(){
  if(loading)return
  loading=true
  try{
   while(active){
    const missing=board.items.find(b=>!cache.has(b.id))
    if(!missing)break
    const tile=tiles.find(t=>t.id===missing.id)
    try{
     if(tile.missing)throw Error('Missing map')
     const mesh=await designMesh(tile.design)
     paintFloor(mesh,tile.paint,tile.filament,tile.reversePaint||tile.paint)
     if(active&&board.items.some(b=>b.id===tile.id))cache.set(tile.id,mesh)
     else{mesh.geometry.dispose();mesh.material.dispose()}
    }catch{
     if(active)cache.set(missing.id,null)
     if(active)error('Could not load '+tile.name+'. Its space is reserved.')
    }
    draw()
   }
  }finally{loading=false}
 }
 function update(next,library){
  const changed=!active||board.width!==next.width||board.depth!==next.depth
  active=true
  board=next
  tiles=library
  cursor.visible=false
  for(const [id,mesh] of cache)if(!board.items.some(b=>b.id===id)){
   mesh?.geometry.dispose();mesh?.material.dispose();cache.delete(id)
  }
  if(changed){
   const w=board.width*pitch,d=board.depth*pitch
   base.scale.set(w,d,1)
   base.position.z=-7.2
   const vertices=[]
   for(let i=0;i<=board.width;i++)vertices.push(i*pitch-w/2,-d/2,-7.1,i*pitch-w/2,d/2,-7.1)
   for(let i=0;i<=board.depth;i++)vertices.push(-w/2,i*pitch-d/2,-7.1,w/2,i*pitch-d/2,-7.1)
   lines.geometry.dispose()
   lines.geometry=new T.BufferGeometry()
   lines.geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
   home()
  }
  base.visible=!board.items.some(b=>b.plate)
  draw()
  if(!loading)ready=load()
 }
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,0,1),7.1)
 function cell(e){
  const box=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-box.left)/box.width-1,y:1-2*(e.clientY-box.top)/box.height},camera)
  if(erasing()){
   const first=ray.intersectObjects(pieces.children,false)[0]
   if(first&&!first.object.userData.item.plate)return first.object.userData.item
  }
  const hit=ray.ray.intersectPlane(plane,new T.Vector3())
  if(!hit)return
  const x=Math.floor(hit.x/pitch+board.width/2),y=Math.floor(hit.y/pitch+board.depth/2)
  if(x>=0&&y>=0&&x<board.width&&y<board.depth)return {x,y}
 }
 canvas.onpointerdown=e=>{down=e.isPrimary&&e.button===0?[e.clientX,e.clientY]:null}
 canvas.onpointermove=e=>{
  if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)down=null
  const pos=!e.buttons&&cell(e)
  const target=pos&&inspect(pos)
  cursor.visible=!!target
  if(target){
   position(cursor,target)
   cursor.scale.set(target.w*pitch,target.d*pitch,1)
   cursor.position.z=-7
   cursor.material.color.set(target.invalid?0xef4430:0xff832e)
  }
  render()
 }
 canvas.onpointerleave=()=>{cursor.visible=false;render()}
 canvas.onpointercancel=()=>{down=null}
 canvas.onpointerup=e=>{
  const pos=down&&cell(e)
  down=null
  if(pos)click(pos)
 }
 function close(){
  active=false
  pieces.clear()
  for(const mesh of cache.values()){
   mesh?.geometry.dispose();mesh?.material.dispose()
  }
  cache.clear()
  renderer.renderLists.dispose()
 }
 async function snapshot(){
  await ready
  if(!active||pieces.children.length!==board.items.length)return
  // Fit the entire scene irrespective of editor zoom, pan or display aspect.
  const eye=new T.OrthographicCamera(-1,1,1,-1,.1,2200)
  eye.up.set(0,0,1)
  eye.position.set(310,-465,590)
  eye.lookAt(0,0,0)
  eye.updateMatrixWorld()
  const bounds=new T.Box3()
  for(const obj of [lines,...pieces.children]){
   obj.updateMatrixWorld()
   obj.geometry.computeBoundingBox()
   const matrix=eye.matrixWorldInverse.clone().multiply(obj.matrixWorld)
   bounds.union(obj.geometry.boundingBox.clone().applyMatrix4(matrix))
  }
  const center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
  const half=.54*Math.max(size.y,size.x/1.8)
  eye.top=center.y+half;eye.bottom=center.y-half
  eye.left=center.x-1.8*half;eye.right=center.x+1.8*half
  eye.updateProjectionMatrix()
  const visible=cursor.visible
  cursor.visible=false
  try{
   renderer.setSize(450,250,false)
   renderer.render(world,eye)
   const image=document.createElement('canvas')
   image.width=450;image.height=250
   image.getContext('2d').drawImage(canvas,0,0,450,250)
   return image.toDataURL('image/webp',.84)
  }finally{cursor.visible=visible;resize()}
 }
 return {update,home,close,snapshot}
}
