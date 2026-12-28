// Metadata and pixels must be committed or removed together.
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
export async function read(store,key){
 const db=await database()
 return new Promise((resolve,reject)=>{
  const table=db.transaction(store).objectStore(store)
  const request=key?table.get(key):table.getAll()
  request.onsuccess=()=>resolve(request.result)
  request.onerror=()=>reject(request.error)
 })
}
export async function write(item,bytes){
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
