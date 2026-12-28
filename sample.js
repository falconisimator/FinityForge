import * as T from 'three'
import {build} from './geometry.js'

// Match the orthographic view of the bundled library icons.
const camera=new T.OrthographicCamera(-19,19,19,-19,.1,100)
camera.up.set(0,0,1)
camera.position.set(33,-40,40)
camera.lookAt(0,0,0)
const scene=new T.Scene()
const sun=new T.DirectionalLight(0xffffff,3)
sun.position.set(-4,-2,6)
scene.add(sun,new T.AmbientLight(0xffffff,1.35))
const material=new T.MeshStandardMaterial({color:0xbdbdbd,flatShading:true,vertexColors:true,roughness:1})
let renderer
export function renderSample(type,frontPixels){
 if(!renderer){
  renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setSize(200,200,false)
 }
 // Supplying pixels directly leaves the designer's active map cache intact.
 const geometry=build({type,width:1,depth:1,seed:1,back:'flat',frontPixels})
 const mesh=new T.Mesh(geometry.center(),material)
 scene.add(mesh)
 try{
  renderer.render(scene,camera)
  return renderer.domElement.toDataURL('image/webp',.94)
 }finally{
  scene.remove(mesh)
  geometry.dispose()
 }
}
