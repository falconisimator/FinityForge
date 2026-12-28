import C from 'clipper-lib'
import earcut from 'earcut'
import {sampleLoop} from './bridges.js'

const S=10000 // integer units per mm
const key=(x,y)=>x*10000000+y

// Follow oriented triangle cuts with solid on the left. Retain the winding
// of holes so an inward offset grows them and contracts the outer wall.
export function loops(segments,tolerance){
 const edges=new Map()
 for(const s of segments){
  const x=Math.round(s[0]*S),y=Math.round(s[1]*S)
  const X=Math.round(s[2]*S),Y=Math.round(s[3]*S)
  const a=key(x,y),b=key(X,Y)
  if(a===b)continue
  edges.set(a,{X:x,Y:y,to:b,other:edges.get(a)})
 }
 const paths=[]
 for(const start of edges.keys()){
  while(edges.has(start)){
   let k=start
   const path=[]
   do{
    const e=edges.get(k)
    if(!e)break
    path.push({X:e.X,Y:e.Y})
    if(e.other)edges.set(k,e.other);else edges.delete(k)
    k=e.to
   }while(k!==start)
   if(k!==start||path.length<3)continue
   const clean=C.Clipper.CleanPolygon(path,tolerance*S)
   if(clean.length>=3)paths.push(clean)
  }
 }
 return paths
}

// Inset the solid by one bead radius, then stroke only each island's
// exterior centreline. The two sides of the stroke are one extrusion.
export function footprint(paths,width){
 const r=width*S/2,tol=Math.max(1,Math.min(60,r*.019))
 const result=new C.PolyTree()
 if(!paths.length)return result
 const inset=new C.ClipperOffset(2,tol)
 inset.AddPaths(paths,C.JoinType.jtRound,C.EndType.etClosedPolygon)
 const centers=[]
 inset.Execute(centers,-r)
 const outer=centers.filter(path=>C.Clipper.Orientation(path))
 if(outer.length){
  const stroke=new C.ClipperOffset(2,tol)
  stroke.AddPaths(outer,C.JoinType.jtRound,C.EndType.etClosedLine)
  stroke.Execute(result,r)
 }
 return result
}

// Horizontal scanline parity distinguishes points supported by the previous
// layer's interior from overhangs. Search only nearby edges for the offset.
function sectionIndex(range){
 const rows=new Map(),cells=new Map()
 const add=(map,k,e)=>{
  const list=map.get(k)
  if(list)list.push(e);else map.set(k,[e])
 }
 function edge(x,y,X,Y){
  const dx=X-x,dy=Y-y
  if(!dx&&!dy)return
  const e={x,y,X,Y,dx,dy,inv:1/(dx*dx+dy*dy)}
  const a=Math.floor(Math.min(y,Y)/range),b=Math.floor(Math.max(y,Y)/range)
  for(let j=a;j<=b;j++){
   if(dy)add(rows,j,e)
   const f=dy?Math.max(0,Math.min(1,(j*range-y)/dy)):0
   const g=dy?Math.max(0,Math.min(1,((j+1)*range-y)/dy)):1
   const left=Math.floor(Math.min(x+dx*f,x+dx*g)/range)
   const right=Math.floor(Math.max(x+dx*f,x+dx*g)/range)
   for(let i=left;i<=right;i++)add(cells,key(i,j),e)
  }
 }
 function offset(x,y){
  const i=Math.floor(x/range),j=Math.floor(y/range)
  let inside=false,best=range*range
  const row=rows.get(j)
  if(row)for(const e of row){
   if((e.y>y)!==(e.Y>y)&&x<e.x+e.dx*(y-e.y)/e.dy)inside=!inside
  }
  if(inside)return 0
  for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
   const list=cells.get(key(u,v))
   if(!list)continue
   for(const e of list){
    const dx=x-e.x,dy=y-e.y
    const f=Math.max(0,Math.min(1,(dx*e.dx+dy*e.dy)*e.inv))
    best=Math.min(best,(dx-f*e.dx)**2+(dy-f*e.dy)**2)
   }
  }
  return best>=range*range?Infinity:Math.sqrt(best)
 }
 return {edge,offset}
}

function join(parts,Type,n){
 const result=new Type(n)
 let pos=0
 for(const part of parts){result.set(part,pos);pos+=part.length}
 return result
}

export function layerBuilder({width,layer,height,nozzle,summaryOnly=false}){
 const parts=[],indices=[],ends=[],range=Math.max(width,4*layer)
 const scores=[],runs=[]
 let previous,prevZ,total=0,weak=0,steep=0,nv=0,ni=0,empty=0
 function add(l,segments,z){
  const paths=loops(segments,Math.min(.01,width*.02))
  const tree=footprint(paths,width)
  const next=sectionIndex(range),v=[],tri=[],colors=[]
  const row={span:0,lever:0,loose:0}
  const bottom=l*layer,top=Math.min(height,bottom+layer)
  for(let node=tree.GetFirst();node;node=node.GetNext()){
   if(node.IsHole())continue
   const coords=[],holes=[],start=nv+v.length/5,transitions=[]
   for(const ring of [node,...node.Childs()]){
    if(summaryOnly&&ring!==node)continue
    let path=ring.Contour()
    if(previous&&ring===node){
     const {points,stats}=sampleLoop(path,S,previous,width,nozzle)
     path=points
     row.span=Math.max(row.span,stats.span)
     row.lever=Math.max(row.lever,stats.lever)
     row.loose+=stats.loose
    }
    if(ring!==node)holes.push(coords.length/2)
    const begin=nv+v.length/5
    for(let i=0;i<path.length;i++){
     const a=path[i],b=path[(i+1)%path.length]
     const x=a.X/S,y=a.Y/S,X=b.X/S,Y=b.Y/S
     // The hollow bead is for display. Only the island outline bounds
     // support, so inward steps land on the previous layer's interior.
     if(ring===node&&node.Parent()===tree)next.edge(x,y,X,Y)
     if(!summaryOnly){
      const d=previous?previous.offset(x,y):0
      const angle=d?Math.atan2(d,z-prevZ)*180/Math.PI:0
      const shift=Math.min(100,d/width*100)
      coords.push(x,y)
      v.push(x,y,bottom,angle,shift,x,y,top,angle,shift)
      colors.push(a.score||0,a.score||0)
      const u=begin+i*2,w=begin+((i+1)%path.length)*2
      if(a.score!==b.score)transitions.push({u,w,value:a.score})
      else tri.push(u,w,w+1,u,w+1,u+1)
     }
     // Count each loop once, excluding the bead's interior boundary.
     if(!previous||ring!==node)continue
     const len=Math.hypot(X-x,Y-y),n=Math.ceil(len/(nozzle*.5))
     total+=len
     for(let j=0;j<n;j++){
      const f=(j+.5)/n
      const offset=previous.offset(x+f*(X-x),y+f*(Y-y))
      if(offset>width/2+1e-6)weak+=len/n
      if(offset>z-prevZ+1e-6)steep+=len/n
     }
    }
   }
   if(summaryOnly)continue
   // A change of category must not smear across a long supported edge.
   for(const {u,w,value} of transitions){
    const end=nv+v.length/5
    for(let k=0;k<10;k++)v.push(v[(w-nv)*5+k])
    colors.push(value,value)
    tri.push(u,end,end+1,u,end+1,u+1)
   }
   const caps=earcut(coords,holes)
   for(let j=0;j<caps.length;j+=3){
    const a=start+2*caps[j],b=start+2*caps[j+1],c=start+2*caps[j+2]
    tri.push(a+1,b+1,c+1,a,c,b)
   }
  }
  if(!tree.GetFirst()&&segments.length)empty++
  nv+=v.length/5;ni+=tri.length
  parts.push(new Float32Array(v));indices.push(new Uint32Array(tri))
  scores.push(new Float32Array(colors));runs.push(row)
  ends.push(ni)
  previous=next;prevZ=z
 }
 function finish(){
  return {vertices:join(parts,Float32Array,nv*5),indices:join(indices,Uint32Array,ni),scores:join(scores,Float32Array,nv),runs,
   ends:new Uint32Array(ends),empty,total,steep,weakLength:weak,weak:total?100*weak/total:0}
 }
 return {add,finish}
}
