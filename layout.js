// One terrain layer and one foundation layer. Coordinates start at lower left.
export function footprint(p,turn=0){
 const structure=['pillar','ladder','stairs','stalagmite'].includes(p.type)
 const w=structure?1:p.width,d=structure?(p.type==='stairs'?2:1):p.depth
 return turn%2?[d,w]:[w,d]
}

export function inside({width,depth},{x,y,w,d}){
 return x>=0&&y>=0&&x+w<=width&&y+d<=depth
}

export function covers(item,x,y){
 return x>=item.x&&x<item.x+item.w&&y>=item.y&&y<item.y+item.d
}

export function placement(board,tile,x,y,turn,flip){
 const [w,d]=footprint(tile.design,turn)
 const plate=tile.design.type==='plate'
 const item={id:tile.id,x,y,w,d,turn,flip,plate}
 if(!inside(board,item))return {error:'That piece extends outside the grid.'}
 if(board.items.some(b=>b.plate===plate&&x<b.x+b.w&&x+w>b.x&&y<b.y+b.d&&y+d>b.y)){
  return {error:'Space occupied. Erase the existing piece first.'}
 }
 return {item}
}

export function validSize(v){
 return Number.isInteger(v)&&v>=1&&v<=12
}

export function restoreBoard(data,tiles){
 const board={width:6,depth:6,items:[]}
 if(!validSize(data?.width)||!validSize(data.depth)||!Array.isArray(data.items))return board
 board.width=data.width
 board.depth=data.depth
 for(const entry of data.items){
  const tile=tiles.find(t=>t.id===entry?.id)
  if(!tile||!Number.isInteger(entry.x)||!Number.isInteger(entry.y)||![0,1,2,3].includes(entry.turn))continue
  const {item}=placement(board,tile,entry.x,entry.y,entry.turn,entry.flip===true&&tile.reversible===true)
  if(item)board.items.push(item)
 }
 return board
}
