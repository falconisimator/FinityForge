import {prepareMaps,floors,maps} from './surfaces.js'
import {build} from './geometry.js'
import {feature} from './structures.js'
import * as T from 'three'

// Both views use identical geometry, centering and color attributes.
export async function designMesh(p){
 const floor=Object.hasOwn(floors,p.type)||Object.hasOwn(maps,p.type)
 if(floor)await prepareMaps(p)
 const geometry=floor||p.type==='plate'?build(p):await feature(p)
 geometry.center()
 geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({
  vertexColors:floor||p.type==='plate',flatShading:true,roughness:.95
 }))
 return mesh
}
