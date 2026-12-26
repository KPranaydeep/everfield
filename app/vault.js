import {schema} from './model.js'
const storageKey='everfield:journal:v1:'+new URL('./',location.href).pathname
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const encode=data=>{
 let s=''
 for(let i=0;i<data.length;i+=8192)s+=String.fromCharCode(...data.subarray(i,i+8192))
 return btoa(s)
}
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const text=new TextEncoder()
export const read=()=>localStorage.getItem(storageKey)
export const isVault=obj=>obj?.format==='everfield-v1'
async function derive(passphrase,salt){
 if(!crypto.subtle)throw Error('Open Everfield over HTTPS to use device encryption.')
 const seed=await crypto.subtle.importKey('raw',text.encode(passphrase.normalize('NFC')),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},seed,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function unlock(obj,passphrase){
 if(!isVault(obj))throw Error('Choose an encrypted Everfield backup.')
 try{
  const salt=decode(obj.salt),iv=decode(obj.iv)
  if(salt.length!==16||iv.length!==12)throw Error()
  const key=await derive(passphrase,salt)
  const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,decode(obj.data))
  const journal=schema.parse(JSON.parse(new TextDecoder().decode(bytes)))
  return {key,salt,journal}
 }catch{throw Error('Could not unlock this journal. Check your passphrase and backup file.')}
}
export async function seal({key,salt},journal){
 const iv=random(12)
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,text.encode(JSON.stringify(schema.parse(journal))))
 return JSON.stringify({format:'everfield-v1',salt:encode(salt),iv:encode(iv),data:encode(new Uint8Array(data))})
}
export async function create(pass,journal){
 const salt=random(16)
 const key=await derive(pass,salt)
 const session={key,salt,raw:null,journal}
 await save(session,journal)
 return session
}
export async function save(session,journal){
 const raw=await seal(session,journal)
 const persist=()=>{
  if(read()!==session.raw)throw Error('Another tab changed the journal. Save a backup of your draft and reopen Everfield.')
  try{localStorage.setItem(storageKey,raw)}
  catch{throw Error('Could not save in this browser. Download your draft before closing.')}
  session.raw=raw
  session.journal=journal
 }
 if(navigator.locks)await navigator.locks.request(storageKey,async()=>persist())
 else persist()
}
