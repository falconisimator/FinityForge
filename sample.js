import * as T from 'three'
import {build} from './geometry.js'

// Match the orthographic view of the bundled library icons.
const camera=new T.OrthographicCamera(-19,19,19,-19,.1,100)
camera.up.set(0,0,1)
camera.position.set(33,-40,40)
camera.lookAt(0,0,0)
camera.updateMatrixWorld()
const scene=new T.Scene()
const sun=new T.DirectionalLight(0xffffff,3)
sun.position.set(-4,-2,6)
scene.add(sun,new T.AmbientLight(0xffffff,1.35))
const material=new T.MeshStandardMaterial({color:0xbdbdbd,flatShading:true,vertexColors:true,roughness:1})
let renderer
export function renderSample(type,frontPixels){
 const geometry=build({type,width:1,depth:1,seed:1,back:'flat',frontPixels})
 try{return thumbnail(new T.Mesh(geometry.center(),material))}
 finally{geometry.dispose()}
}

// Borrow geometry and material without moving the editor mesh.
export function thumbnail(source){
 if(!renderer){
  renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setSize(200,200,false)
 }
 const mesh=new T.Mesh(source.geometry,source.material)
 const box=source.geometry.boundingBox.clone().applyMatrix4(camera.matrixWorldInverse)
 const size=box.getSize(new T.Vector3())
 camera.zoom=35/Math.max(size.x,size.y)
 camera.position.setLength(300)
 camera.far=700
 camera.updateProjectionMatrix()
 scene.add(mesh)
 try{
  renderer.render(scene,camera)
  return renderer.domElement.toDataURL('image/webp',.9)
 }finally{scene.remove(mesh)}
}
