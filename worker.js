import {slice} from './slice.js'
import {layerBuilder} from './layers.js'

self.onmessage=({data})=>{
 const model=layerBuilder(data)
 const result=slice(data,(l,segments,z)=>{
  model.add(l,segments,z)
  if(l%32===0)self.postMessage({progress:Math.round(100*l*data.layer/data.height)})
 })
 result.printed=model.finish()
 const printed=result.printed
 self.postMessage(result,[result.angles.buffer,result.shifts.buffer,printed.vertices.buffer,printed.indices.buffer,printed.ends.buffer,printed.scores.buffer])
}
