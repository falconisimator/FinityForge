import * as T from 'three'
import {slicer} from './slice.js'

export const orientations={
 '1':'Front edge (−Y) down','2':'Right edge (+X) down',
 '3':'Back edge (+Y) down','4':'Left edge (−X) down',
 F1:'Front face (+Z) down',F2:'Back face (−Z) down'
}
export function orient(obj,side){
 const half=Math.PI/2
 if(side==='F1'||side==='F2')obj.rotation.set(side==='F1'?Math.PI:0,0,0)
 else obj.rotation.set(half,0,-(Number(side)-1)*half,'XYZ')
 obj.updateMatrixWorld()
}

// Keep a separate preview mesh. Cutaways and colours never alter STL output.
function orientedGeometry(source,side){
 const g=new T.BufferGeometry()
 const input=source.geometry
 const index=input.index.array,src=input.attributes.position.array
 const xyz=new Float32Array(index.length*3)
 for(let i=0;i<index.length;i++){
  const a=index[i]*3
  xyz[3*i]=src[a];xyz[3*i+1]=src[a+1];xyz[3*i+2]=src[a+2]
 }
 g.setAttribute('position',new T.BufferAttribute(xyz,3))
 const transform=new T.Object3D()
 orient(transform,side)
 g.applyMatrix4(transform.matrixWorld)
 g.computeBoundingBox()
 return g
}
export function checkSide(source,side,settings,done,fail){
 const g=orientedGeometry(source,side)
 const xyz=g.attributes.position.array
 const {min,max}=g.boundingBox
 for(let i=2;i<xyz.length;i+=3)xyz[i]-=min.z
 const worker=slicer()
 worker.onmessage=({data})=>{
  if(data.printed){worker.terminate();done(data.printed)}
 }
 worker.onerror=()=>{worker.terminate();fail()}
 worker.postMessage({...settings,xyz,height:max.z-min.z,summaryOnly:true},[xyz.buffer])
 return worker
}
export function preview(source,side){
 const g=orientedGeometry(source,side)
 const xyz=g.attributes.position.array
 const size=g.boundingBox.getSize(new T.Vector3())
 const height=size.z
 const values=new T.BufferAttribute(new Float32Array(xyz.length/3*2),2)
 g.setAttribute('values',values)
 const bottom=g.boundingBox.min.z
 const uniforms={shiftMode:{value:false},layered:{value:true},bottom:{value:bottom},stepZ:{value:.2},cut:{value:height+1}}
 const mat=new T.ShaderMaterial({
  uniforms,side:T.DoubleSide,
  vertexShader:`
   attribute vec2 values;
   attribute float bridge;
   uniform bool bridgeMode;
   uniform vec2 limits;
   uniform bool shiftMode;
   uniform float bottom;
   varying float z,a;
   varying vec3 v,local;
   void main(){
    z=position.z-bottom;
    a=shiftMode?values.y:values.x;
    if(bridgeMode)a=45.*min(2.,abs(bridge)/(bridge<0.?limits.y:limits.x));
    vec4 p=modelViewMatrix*vec4(position,1.);
    v=p.xyz;
    local=position;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   uniform float stepZ,cut;
   varying float z,a;
   varying vec3 v,local;
   uniform bool layered,shiftMode;
   vec3 heat(float t){
    vec3 green=vec3(19.,132.,113.)/255.,lime=vec3(112.,186.,105.)/255.;
    vec3 yellow=vec3(1.,221./255.,0.),orange=vec3(1.,131./255.,36./255.),red=vec3(223.,48.,41.)/255.;
    if(shiftMode){
     if(t<30.)return mix(green,lime,t/30.);
     if(t<60.)return mix(lime,yellow,(t-30.)/30.);
     if(t<75.)return mix(yellow,orange,(t-60.)/15.);
     return mix(orange,red,(t-75.)/15.);
    }
    if(t<27.)return mix(green,lime,t/27.);
    if(t<45.)return mix(lime,yellow,(t-27.)/18.);
    if(t<63.)return mix(yellow,orange,(t-45.)/18.);
    return mix(orange,red,(t-63.)/27.);
   }
   void main(){
    vec3 n=normalize(cross(dFdx(v),dFdy(v)));
    float f=z/stepZ;
    float px=fwidth(f);
    vec3 surface=normalize(cross(dFdx(local),dFdy(local)));
    if(!layered&&z>cut)discard;
    bool wall=layered&&abs(surface.z)<.5;
    float groove=wall?(1.-smoothstep(.015,.09+px*.4,abs(fract(f+.5)-.5)))*(1.-smoothstep(.4,1.,px)):0.;
    float diffuse=dot(n,normalize(vec3(-.4,.65,.65)));
    if(wall)diffuse+=.54*(2.*fract(f)-1.)*(1.-smoothstep(.15,.55,px));
    float metric=layered&&surface.z>.5?0.:a;
    vec3 color=heat(clamp(metric,0.,90.))*(.84+.19*diffuse-.24*groove);
    if(!gl_FrontFacing)color*=.60;
    gl_FragColor=vec4(color,1.);
   }`
 })
 uniforms.bridgeMode={value:false}
 uniforms.limits={value:new T.Vector2(5,1)}
 mat.defaultAttributeValues.bridge=[0]
 const object=new T.Mesh(g,mat)
 const stacked=new T.BufferGeometry()
 let worker,ends
 function stop(){worker?.terminate();worker=null}
 function analyze(nozzle,layer,width,done,fail,progress){
  stop()
  const positions=xyz.slice()
  for(let i=2;i<positions.length;i+=3)positions[i]-=g.boundingBox.min.z
  uniforms.stepZ.value=layer
  uniforms.cut.value=height+1
  worker=slicer()
  worker.onmessage=({data})=>{
   if(data.progress!==undefined){progress(data.progress);return}
   stop()
   for(let i=0;i<data.angles.length;i++){
    for(let j=0;j<3;j++)values.setXY(i*3+j,data.angles[i],data.shifts[i])
   }
   values.needsUpdate=true
   const printed=data.printed
   stacked.dispose()
   const buffer=new T.InterleavedBuffer(printed.vertices,5)
   stacked.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0))
   stacked.setAttribute('values',new T.InterleavedBufferAttribute(buffer,2,3))
   stacked.setAttribute('bridge',new T.BufferAttribute(printed.scores,1))
   stacked.setIndex(new T.BufferAttribute(printed.indices,1))
   stacked.boundingBox=g.boundingBox.clone()
   stacked.boundingBox.min.z=0;stacked.boundingBox.max.z=height
   stacked.boundingSphere=stacked.boundingBox.getBoundingSphere(new T.Sphere())
   ends=printed.ends
   setLayers(uniforms.layered.value)
   done(data)
  }
  worker.onerror=()=>{stop();fail()}
  worker.postMessage({xyz:positions,nozzle,layer,width,height},[positions.buffer])
 }
 function setLayers(on){
  uniforms.layered.value=on
  object.geometry=on?stacked:g
  object.position.z=on?bottom:0
  uniforms.bottom.value=on?0:bottom
  mat.side=on?T.FrontSide:T.DoubleSide
  mat.needsUpdate=true
 }
 function clip(l,all){
  uniforms.cut.value=all?height+1:uniforms.stepZ.value*l
  if(ends)stacked.setDrawRange(0,ends[l-1])
 }
 function dispose(){stop();stacked.dispose();g.dispose();mat.dispose()}
 function setShift(on){uniforms.shiftMode.value=on}
 function setBridge(on,span,lever){
  uniforms.bridgeMode.value=on
  uniforms.limits.value.set(span,lever)
 }
 return {object,size,bottom,analyze,clip,dispose,stop,setShift,setBridge,setLayers}
}
