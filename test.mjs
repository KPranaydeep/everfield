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
const {weekly,startTrial,results,addDays,currentWeek,emptyWeek}=await import('./app/circle.js')
const profile={...initial(),hours:7,fit:{...initial().fit,effort:0,energy:0}}
assert.deepEqual(weekly(profile).blocks,[6,5,3])
assert.equal(weekly(profile).walk,false)
for(const hours of [0,.5,1,3.5,6.5,7,8,15]){
 const b=weekly({...profile,hours}).blocks
 assert.ok(b.reduce((s,n)=>s+n,0)*30<=hours*60)
}
for(const patch of [{minutes:20},{company:1},{exclude:'Book club'},{exclude:'reading'}]){
 assert.ok(weekly({...profile,fit:{...profile.fit,...patch}}).skip)
}
const start='2027-01-01',trial=schema.parse(startTrial(profile,start))
assert.equal(addDays(start,90),'2027-04-01')
assert.equal(currentWeek(start,'2027-03-31'),12)
assert.equal(currentWeek(start,'2027-04-25'),12)
assert.equal(trial.hobbies[0].status,'Experiment')
assert.equal(startTrial({...profile,hobbies:trial.hobbies},start).hobbies.length,1)
assert.throws(()=>startTrial(trial,start))
assert.equal(results(trial).value,null)
trial.circle.weeks[0]={...emptyWeek(),talks:10,recall:20,applied:5,reading:30,note:'Synthetic progress'}
trial.circle.contacts=2
assert.equal(results(trial).overall,null)
trial.circle.ratings=[10,6,6,6,6]
assert.equal(results(trial).fit,7.4)
assert.equal(results(trial).overall,9.22)
trial.circle.weeks[0].talks=0
assert.equal(results(trial).value,7.5)
assert.equal(results(trial).hours,30)
await save({...copy,raw:read()},trial)
assert.ok(!read().includes('Synthetic progress'))
assert.deepEqual((await unlock(JSON.parse(read()),key)).journal,trial)
console.log('Time, exclusions, scores, dates and encrypted trial restore passed')
