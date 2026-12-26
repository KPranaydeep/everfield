import assert from 'node:assert/strict'
import {readFileSync as readFile,readdirSync} from 'node:fs'
import {initial,schema} from './app/model.js'
import {discover} from './app/paths.js'
globalThis.location=new URL('https://example.org/everfield/')
const kv=new Map()
Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>kv.get(k)??null,setItem:(k,v)=>kv.set(k,v)},configurable:true})
const {create,unlock,save,read}=await import('./app/vault.js')
const sample=initial()
assert.deepEqual(sample.hobbies,[])
assert.equal(sample.hours,0)
sample.hours=4
sample.ideas[0]='Synthetic test entry'
const key=crypto.randomUUID()
const a=await create(key,sample)
const old=read()
assert.ok(!old.includes(sample.ideas[0])&&!old.includes(key))
assert.deepEqual((await unlock(JSON.parse(old),key)).journal,sample)
await assert.rejects(unlock(JSON.parse(old),'wrong passphrase'))
await save(a,{...sample,hours:9})
assert.notEqual(read(),old)
assert.equal((await unlock(JSON.parse(read()),key)).journal.hours,9)
await assert.rejects(save({...a,raw:old},sample))
let copy=await unlock(JSON.parse(old),key)
kv.clear()
await save({...copy,raw:null},copy.journal)
assert.deepEqual((await unlock(JSON.parse(read()),key)).journal,sample)
assert.ok(discover(schema.parse(sample)).choices.length>0)
assert.equal(initial().birth,'')
const bundle=readFile('docs/app.js','utf8')
assert.ok(!/chatgpt|openai\.com|\/api\/journal|\b(?:19|20)\d\d-\d\d-\d\d\b|@gmail\.com/i.test(bundle))
const worker=readFile('docs/sw.js','utf8')
for (const name of readdirSync('docs'))if(name!=='sw.js')assert.ok(worker.includes(name))
console.log('Encrypted storage, backup transfer, incorrect passphrase, stale edits, clean build and offline list passed')
