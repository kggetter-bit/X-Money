let promise;
const db=()=>promise??=new Promise((resolve,reject)=>{const r=indexedDB.open('x-money-vault-v2',1);r.onupgradeneeded=()=>{r.result.createObjectStore('snapshots',{keyPath:'id'});r.result.createObjectStore('files',{keyPath:'id'});};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
async function request(store,mode,fn){const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction(store,mode),r=fn(tx.objectStore(store));tx.oncomplete=()=>resolve(r.result);tx.onerror=()=>reject(tx.error);});}
export async function backup(owner,state){const id=owner+'|'+Date.now()+'|'+crypto.randomUUID();await request('snapshots','readwrite',s=>s.put({id,owner,date:new Date().toISOString(),state:structuredClone(state)}));const items=await listBackups(owner);for(const old of items.slice(30))await request('snapshots','readwrite',s=>s.delete(old.id));}
export async function listBackups(owner){return (await request('snapshots','readonly',s=>s.getAll())).filter(x=>x.owner===owner).sort((a,b)=>b.date.localeCompare(a.date));}
export async function addFile(owner,file){const id=owner+'|'+crypto.randomUUID();await request('files','readwrite',s=>s.put({id,owner,file}));return id;}
export async function readFile(owner,id){const r=await request('files','readonly',s=>s.get(id));if(!r||r.owner!==owner)throw Error('ไม่พบไฟล์แนบในอุปกรณ์นี้');return r.file;}
