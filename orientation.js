// Compare absolute exposed lengths so a long perimeter cannot dilute a bad section.
export function rankSides(results,spanLimit,leverLimit){
 return Object.entries(results).map(([id,result])=>{
  const {empty,steep,weakLength,runs}=result
  let red=0,loose=0,span=0,lever=0,risk=steep+weakLength
  for(const row of runs){
   loose+=row.loose
   span=Math.max(span,row.span)
   lever=Math.max(lever,row.lever)
   if(row.span>=2*spanLimit||row.lever>=2*leverLimit)red++
   risk+=row.span**2/spanLimit+2*row.lever**2/leverLimit
  }
  return {id,empty,loose,red,span,lever,steepPercent:result.total?100*steep/result.total:0,risk:Math.round(risk*100)}
 }).sort((a,b)=>a.empty-b.empty||a.loose-b.loose||a.red-b.red||a.risk-b.risk||Number(a.id)-Number(b.id))
}
