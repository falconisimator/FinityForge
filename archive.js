// Read one image from an ambientCG ZIP. Never extract paths or other files.
export async function mapFromZip(file,colorOnly=false){
 const limit=64*1024*1024
 const view=async(start,length)=>new DataView(await file.slice(start,start+length).arrayBuffer())
 const end=await view(Math.max(0,file.size-65557),65557)
 let offset=end.byteLength-22
 while(offset>=0&&end.getUint32(offset,true)!==0x06054b50)offset--
 if(offset<0)throw Error('Invalid ZIP')
 const length=end.getUint32(offset+12,true),start=end.getUint32(offset+16,true)
 if(length>4*1024*1024||start+length>file.size)throw Error('Unsupported ZIP')
 const directory=await view(start,length)
 const decoder=new TextDecoder()
 let selected
 for(let i=0;i<length;){
  if(directory.getUint32(i,true)!==0x02014b50)throw Error('Invalid directory')
  const n=directory.getUint16(i+28,true)
  const name=decoder.decode(new Uint8Array(directory.buffer,i+46,n))
  const match=name.match(/(?:^|[_/ -])(displacement|height|color)\.(?:png|jpe?g|webp)$/i)
  if(match&&(!colorOnly||match[1].toLowerCase()==='color')){
   const color=match[1].toLowerCase()==='color'
   selected={color,method:directory.getUint16(i+10,true),size:directory.getUint32(i+20,true),
    raw:directory.getUint32(i+24,true),at:directory.getUint32(i+42,true)}
   if(!color)break
  }
  i+=46+n+directory.getUint16(i+30,true)+directory.getUint16(i+32,true)
 }
 if(!selected)throw Error('No displacement, height or color map found')
 const {method,size,raw,at,color}=selected
 if(size>limit||raw>limit||![0,8].includes(method))throw Error('Unsupported image size or compression')
 const local=await view(at,30)
 if(local.getUint32(0,true)!==0x04034b50)throw Error('Invalid entry')
 const begin=at+30+local.getUint16(26,true)+local.getUint16(28,true)
 if(begin+size>start||(!method&&size!==raw))throw Error('Incomplete image')
 const packed=file.slice(begin,begin+size)
 if(!method)return {image:packed,color}
 const reader=packed.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
 const chunks=[]
 let total=0
 while(true){
  const {done,value}=await reader.read()
  if(done)break
  total+=value.length
  if(total>raw){await reader.cancel();throw Error('Invalid image size')}
  chunks.push(value)
 }
 if(total!==raw)throw Error('Incomplete image')
 return {image:new Blob(chunks),color}
}
