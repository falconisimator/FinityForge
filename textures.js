import {mapFromZip} from './archive.js'
import {paletteFromPixels} from './paint.js'
import {renderSample} from './sample.js'
const $=id=>document.getElementById(id)
const media='https://acg-media.struffelproductions.com/file/ambientCG-Web/media/thumbnail/256-WEBP/'
const source='https://f003.backblazeb2.com/file/ambientCG-Web/media/surface-preview/'
const pageSize=12
let connection
function database(){
 if(!connection)connection=new Promise((resolve,reject)=>{
  const request=indexedDB.open('finityforge-textures',1)
  request.onupgradeneeded=()=>{
   request.result.createObjectStore('library')
   request.result.createObjectStore('pixels')
  }
  request.onsuccess=()=>resolve(request.result)
  request.onerror=()=>reject(request.error)
 })
 return connection
}
async function read(store,key){
 const db=await database()
 return new Promise((resolve,reject)=>{
  const table=db.transaction(store).objectStore(store)
  const request=key?table.get(key):table.getAll()
  request.onsuccess=()=>resolve(request.result)
  request.onerror=()=>reject(request.error)
 })
}
async function write(item,bytes){
 const db=await database()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['library','pixels'],'readwrite')
  tx.oncomplete=resolve
  tx.onabort=()=>reject(tx.error)
  for(const [table,value] of [['library',item],['pixels',bytes]]){
   const store=tx.objectStore(table)
   if(bytes)store.put(value,item.key)
   else store.delete(item.key)
  }
 })
}
function canvas(size){
 const c=document.createElement('canvas')
 c.width=c.height=size
 return c.getContext('2d')
}
async function samplePalette(blob){
 const image=await createImageBitmap(blob,{resizeWidth:128,resizeHeight:128})
 const ctx=canvas(128)
 ctx.drawImage(image,0,0,128,128)
 image.close()
 return paletteFromPixels(ctx.getImageData(0,0,128,128).data)
}
async function decode(blob){
 if(blob.size>64*1024*1024)throw Error('Choose an image smaller than 64 MB.')
 const image=await createImageBitmap(blob,{resizeWidth:1024,resizeHeight:1024,resizeQuality:'high'})
 const ctx=canvas(1024)
 ctx.drawImage(image,0,0,1024,1024)
 image.close()
 const data=ctx.getImageData(0,0,1024,1024).data,bytes=new Uint8Array(1024*1024)
 let min=255,max=0
 for(let k=0,i=0;k<bytes.length;k++,i+=4){
  const v=Math.round((.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])*data[i+3]/255)
  min=Math.min(min,v);max=Math.max(max,v)
  bytes[k]=v
 }
 if(max===min)throw Error('This image has no height variation. Choose another map.')
 return bytes
}
async function exportMap(item){
 const bytes=await read('pixels',item.key)
 const ctx=canvas(1024),image=ctx.createImageData(1024,1024)
 for(let i=0;i<bytes.length;i++){
  image.data.fill(bytes[i],4*i,4*i+3)
  image.data[4*i+3]=255
 }
 ctx.putImageData(image,0,0)
 const a=document.createElement('a')
 a.download=item.key+'-height.png'
 a.href=ctx.canvas.toDataURL()
 a.click()
}
function button(label,action){
 const b=document.createElement('button')
 b.textContent=label
 b.onclick=action
 return b
}
export function textureBrowser({presets,register,remove,select}){
 const dialog=$('textures'),search=$('textureSearch'),status=$('textureStatus'),grid=$('textureGrid')
 const library=new Map()
 // Share renders across the sidebar and browser. Discard them with the record.
 const previews=new WeakMap()
 let queue=Promise.resolve()
 async function thumbnail(img,key){
  const item=library.get(key)
  if(!item)return
  if(!previews.has(item)){
   const task=queue.then(async()=>{
    await new Promise(resolve=>requestAnimationFrame(resolve))
    const bytes=await read('pixels',key)
    if(bytes&&library.get(key)===item)return renderSample(key,bytes)
   }).catch(()=>item.thumbnail)
   previews.set(item,task)
   queue=task
  }
  const src=await previews.get(item)
  if(src)img.src=src
  else img.hidden=true
 }
 let catalog=[],page=0,saved=false,busy=false,controller
 function updateCount(){
  $('savedOnly').textContent='Downloaded ('+library.size+')'
 }
 function add(item){
  library.set(item.key,item)
  register(item,()=>read('pixels',item.key))
 }
 async function restore(){
  try{
   for(const item of await read('library')){
    if(/^(cg|local)-[a-zA-Z0-9-]+$/.test(item.key)&&/^[a-zA-Z0-9 _-]+$/.test(item.title))add(item)
   }
  }catch{status.textContent='Enable browser storage to save textures.'}
  updateCount()
 }
 function use(item){
  dialog.close()
  select(item.key)
 }
 async function save(item,file){
  if(busy)return
  busy=true
  controller=new AbortController()
  const {signal}=controller
  dialog.setAttribute('aria-busy','true')
  status.textContent=(file?'Importing ':'Downloading ')+item.title+'…'
  try{
   if(!file){
    try{
     const res=await window.fetch(source+item.id+'/'+item.id+'_SQ_'+item.kind+'.jpg',{signal,credentials:'omit'})
     if(!res.ok)throw Error('Download unavailable')
     file=await res.blob()
    }catch{
     if(signal.aborted)return
     const link=document.createElement('a')
     link.textContent='Download '+item.title+' ZIP'
     link.href='https://ambientcg.com/get?file='+item.id+'_1K-JPG.zip'
     link.target='_blank';link.rel='noopener noreferrer'
     status.replaceChildren('Direct map unavailable. ',link,', then choose Import ZIP or image. No unpacking needed.')
     return
    }
   }else if(/\.zip$/i.test(file.name)){
    const result=await mapFromZip(file)
    if(!result.color){
     try{item={...item,palette:await samplePalette((await mapFromZip(file,true)).image)}}catch{}
    }
    file=result.image
    item={...item,kind:result.color?'Color':'Displacement'}
   }
   const bytes=await decode(file)
   if(item.kind==='Color')item={...item,palette:await samplePalette(file)}
   if(signal.aborted)return
   await write(item,bytes)
   add(item)
   if(!signal.aborted)use(item)
  }catch(e){
   if(signal.aborted)return
   status.textContent=e.name==='QuotaExceededError'?'Storage full. Remove a saved texture and retry.':
    e.message.startsWith('This image')||e.message.startsWith('Choose an image')?e.message:
    'Could not save this map. Check browser storage and use a 1K ambientCG ZIP or a PNG, JPG or WebP image.'
  }finally{
   busy=false
   dialog.removeAttribute('aria-busy')
   updateCount()
  }
 }
 function render(){
  const query=search.value.toLowerCase().trim()
  const terms=query.split(/\s+/)
  const items=[...library.values()]
  if(!saved)items.push(...presets,...catalog.filter(item=>!library.has(item.key)))
  const matches=items.filter(item=>{
   const text=[item.title,item.id,item.tags].join(' ').toLowerCase()
   return terms.every(q=>text.includes(q))
  })
  const exact=matches.findIndex(item=>item.id?.toLowerCase()===query)
  if(exact>0)matches.unshift(...matches.splice(exact,1))
  page=Math.min(page,Math.max(0,Math.ceil(matches.length/pageSize)-1))
  const start=page*pageSize
  grid.replaceChildren()
  for(const item of matches.slice(start,start+pageSize)){
   const existing=library.get(item.key)
   const card=document.createElement('article')
   const img=new Image()
   img.alt=''
   if(existing)thumbnail(img,item.key)
   else img.src=item.thumbnail||media+item.id+'.webp'
   img.onerror=()=>{img.hidden=true}
   const title=document.createElement(item.id?'a':'strong')
   title.textContent=item.title
   if(item.id){
    title.href='https://ambientcg.com/a/'+item.id
    title.target='_blank';title.rel='noopener noreferrer'
    title.title='Open on ambientCG'
   }
   const info=document.createElement('small')
   info.textContent=item.preset?'Built in':existing?'Downloaded':item.kind==='Color'?'Estimated from color':'Displacement'
   const apply=button(existing||item.preset?'Use texture':'Download & use',()=>existing||item.preset?use(item):save(item))
   card.append(img,title,info,apply)
   if(existing){
    const tools=document.createElement('div')
    tools.className='row'
    tools.append(button('PNG',()=>exportMap(item).catch(()=>status.textContent='Map unavailable.')),
     button('Remove',async()=>{
      if(!confirm('Remove '+item.title+' from this browser?'))return
      try{
       await write(item,null)
       library.delete(item.key)
       remove(item)
       updateCount()
       render()
      }catch{status.textContent='Could not remove this texture.'}
     }))
    card.append(tools)
   }
   grid.append(card)
  }
  grid.scrollTop=0
  $('textureCount').textContent=matches.length?(start+1)+'–'+Math.min(start+pageSize,matches.length)+' of '+matches.length:saved&&!library.size?'No downloads':'No matches'
  $('prevTextures').disabled=!page
  $('nextTextures').disabled=start+pageSize>=matches.length
  $('savedOnly').setAttribute('aria-pressed',String(saved))
  $('allTextures').setAttribute('aria-pressed',String(!saved))
 }
 async function open(){
  dialog.showModal()
  search.focus()
  status.textContent=''
  render()
  if(catalog.length)return
  status.textContent='Loading catalog…'
  try{
   const res=await fetch('./catalog.bin')
   if(!res.ok)throw Error()
   const rows=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json()
   catalog=rows.map(([id,title,kind,tags])=>({id,title,kind,tags,key:'cg-'+id}))
   if(!busy)status.textContent=''
   render()
  }catch{status.textContent='Catalog unavailable. Downloaded textures and image import still work.'}
 }
 dialog.onclose=()=>controller?.abort()
 $('closeTextures').onclick=()=>dialog.close()
 $('prevTextures').onclick=()=>{page--;render()}
 $('nextTextures').onclick=()=>{page++;render()}
 function filter(downloaded){
  saved=downloaded
  status.textContent=''
  page=0
  render()
 }
 $('savedOnly').onclick=()=>filter(true)
 $('allTextures').onclick=()=>filter(false)
 search.oninput=()=>{page=0;status.textContent='';render()}
 $('importMap').onclick=()=>$('mapFile').click()
 $('mapFile').onchange=()=>{
  const file=$('mapFile').files[0]
  if(!file)return
  $('mapFile').value=''
  const title=file.name.replace(/\.[^.]*$/,'').replace(/[^a-zA-Z0-9 _-]/g,' ').trim().slice(0,42)||'Local map'
  const match=catalog.find(t=>file.name.toLowerCase()===t.id.toLowerCase()+'_1k-jpg.zip')
  if(match){
   if(library.has(match.key))use(library.get(match.key))
   else save(match,file)
   return
  }
  save({key:'local-'+crypto.randomUUID(),title},file)
 }
 async function suggest(key,signal){
  const item=library.get(key)
  if(item?.palette)return item.palette
  const id=item?item.id:key
  if(!id||!/^\w+$/.test(id))return null
  const response=await window.fetch(source+id+'/'+id+'_SQ_Color.jpg',{signal,credentials:'omit'})
  if(!response.ok)throw Error('Missing color map')
  return samplePalette(await response.blob())
 }
 return {open,restore,suggest,thumbnail,hasSource:key=>!library.has(key)||Boolean(library.get(key).id||library.get(key).palette)}
}
