import {test} from 'node:test'
import assert from 'node:assert/strict'
import {arrange,measure,plateSTL,countPieces} from '../plates.js'

test('scene counts do not multiply by grid size or separate rotated copies',()=>{
 const counts=countPieces([{id:'a',turn:1,w:2},{id:'a',flip:true},{id:'b',plate:true}])
 assert.deepEqual([...counts],[['a',2],['b',1]])
})

test('plate packing respects gaps, edges, triangle budget and fitted orientations',()=>{
 const part={name:'test',count:5,w:20,d:10,triangles:10}
 const result=arrange([part],45,25,5)
 assert.deepEqual(result.map(p=>p.length),[4,1])
 assert.deepEqual(result[0].map(p=>[p.x,p.y]),[[0,0],[25,0],[0,15],[25,15]])
 assert.deepEqual(arrange([part],220,220,5,20).map(p=>p.length),[2,2,1])
 assert.throws(()=>arrange([part],19,25,1),/does not fit/)
})

test('binary plate contains each requested copy on the bed with the specified clearance',async()=>{
 const tile={id:'a',name:'Smooth',design:{type:'flat',back:'flat',width:1,depth:1,seed:1}}
 const part=await measure(tile,'1',2)
 const [plate]=arrange([part],220,220,5)
 const data=await plateSTL(plate,[tile])
 assert.equal(data.getUint32(80,true),part.triangles*2)
 for(let copy=0;copy<2;copy++){
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity]
  for(let i=0;i<part.triangles;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
   const value=data.getFloat32(84+50*(i+copy*part.triangles)+12+12*j+4*k,true)
   min[k]=Math.min(min[k],value)
   max[k]=Math.max(max[k],value)
  }
  const round=v=>Math.round(v*100)/100
  assert.deepEqual(min.map(round),[copy*30.1,0,0])
  assert.deepEqual(max.map(round),[round(copy*30.1+25.1),7,25.1])
 }
})
