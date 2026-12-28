import * as T from 'three'
import {STLExporter} from 'three/examples/jsm/exporters/STLExporter.js'
import {orient} from './preview.js'
import {designMesh} from './model.js'

export function countPieces(items){
 const counts=new Map()
 for(const {id} of items)counts.set(id,(counts.get(id)||0)+1)
 return counts
}

// Shelf packing in mm. Never change the chosen bed orientation to make a part fit.
// Split large jobs before the browser needs a single very large binary buffer.
export function arrange(parts,width,depth,gap,maxTriangles=2000000){
 const plates=[]
 let plate,x=0,y=0,row=0,triangles=0
 for(const part of [...parts].sort((a,b)=>b.d-a.d||b.w-a.w)){
  if(part.w>width+1e-4||part.d>depth+1e-4)throw Error(part.name+' does not fit. Change its orientation or usable bed size.')
  for(let n=0;n<part.count;n++){
   if(x+part.w>width+1e-4){x=0;y+=row+gap;row=0}
   if(!plate||y+part.d>depth+1e-4||triangles+part.triangles>maxTriangles){
    plate=[]
    plates.push(plate)
    x=y=row=triangles=0
   }
   plate.push({...part,x,y})
   x+=part.w+gap
   row=Math.max(row,part.d)
   triangles+=part.triangles
  }
 }
 return plates
}

function dispose(mesh){
 mesh.geometry.dispose()
 mesh.material.dispose()
}

export async function measure(tile,side,count){
 const mesh=await designMesh(tile.design)
 try{
  orient(mesh,side)
  const bounds=new T.Box3().setFromObject(mesh,true)
  const size=bounds.getSize(new T.Vector3())
  return {id:tile.id,name:tile.name,side,count,w:size.x,d:size.y,min:bounds.min,triangles:mesh.geometry.index.count/3}
 }finally{dispose(mesh)}
}

export async function plateSTL(plate,tiles){
 const group=new T.Group(),models=new Map()
 try{
  for(const part of plate){
   if(!models.has(part.id)){
    const tile=tiles.find(t=>t.id===part.id)
    models.set(part.id,await designMesh(tile.design))
   }
   const source=models.get(part.id)
   const obj=new T.Mesh(source.geometry,source.material)
   orient(obj,part.side)
   obj.position.set(part.x-part.min.x,part.y-part.min.y,-part.min.z)
   group.add(obj)
  }
  group.updateMatrixWorld(true)
  return new STLExporter().parse(group,{binary:true})
 }finally{for(const mesh of models.values())dispose(mesh)}
}
