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
export function preview(source,side){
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
 const size=g.boundingBox.getSize(new T.Vector3())
 const height=size.z
 const values=new T.BufferAttribute(new Float32Array(index.length*2),2)
 g.setAttribute('values',values)
 const uniforms={shiftMode:{value:false},bottom:{value:g.boundingBox.min.z},stepZ:{value:.2},cut:{value:height+1}}
 const mat=new T.ShaderMaterial({
  uniforms,side:T.DoubleSide,
  vertexShader:`
   attribute vec2 values;
   uniform bool shiftMode;
   uniform float bottom;
   varying float z,a;
   varying vec3 v;
   void main(){
    z=position.z-bottom;
    a=shiftMode?values.y*0.9:values.x;
    vec4 p=modelViewMatrix*vec4(position,1.);
    v=p.xyz;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   uniform float stepZ,cut;
   varying float z,a;
   varying vec3 v;
   vec3 heat(float t){
    vec3 green=vec3(19.,132.,113.)/255.,lime=vec3(112.,186.,105.)/255.;
    vec3 yellow=vec3(1.,221./255.,0.),orange=vec3(1.,131./255.,36./255.),red=vec3(223.,48.,41.)/255.;
    if(t<27.)return mix(green,lime,t/27.);
    if(t<45.)return mix(lime,yellow,(t-27.)/18.);
    if(t<63.)return mix(yellow,orange,(t-45.)/18.);
    return mix(orange,red,(t-63.)/27.);
   }
   void main(){
    vec3 n=normalize(cross(dFdx(v),dFdy(v)));
    float f=z/stepZ;
    float px=fwidth(f);
    if(z>cut)discard;
    float groove=(1.-smoothstep(.015,.09+px*.4,abs(fract(f+.5)-.5)))*(1.-smoothstep(.4,1.,px))*smoothstep(.001,.03,px);
    float diffuse=dot(n,normalize(vec3(-.4,.65,.65)));
    vec3 color=heat(clamp(a,0.,90.))*(.84+.19*diffuse-.18*groove);
    if(!gl_FrontFacing)color*=.60;
    gl_FragColor=vec4(color,1.);
   }`
 })
 const object=new T.Mesh(g,mat)
 let worker
 function stop(){worker?.terminate();worker=null}
 function analyze(nozzle,layer,width,done,fail){
  stop()
  const positions=xyz.slice()
  for(let i=2;i<positions.length;i+=3)positions[i]-=g.boundingBox.min.z
  uniforms.stepZ.value=layer
  uniforms.cut.value=height+1
  worker=slicer()
  worker.onmessage=({data})=>{
   stop()
   for(let i=0;i<data.angles.length;i++){
    for(let j=0;j<3;j++)values.setXY(i*3+j,data.angles[i],data.shifts[i])
   }
   values.needsUpdate=true
   done(data)
  }
  worker.onerror=()=>{stop();fail()}
  worker.postMessage({xyz:positions,nozzle,layer,width,height},[positions.buffer])
 }
 function clip(l,all){uniforms.cut.value=all?height+1:uniforms.stepZ.value*l}
 function dispose(){stop();g.dispose();mat.dispose()}
 function setShift(on){uniforms.shiftMode.value=on}
 return {object,size,analyze,clip,dispose,stop,setShift}
}
