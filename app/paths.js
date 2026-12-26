import {utility,coverage} from './value.js'
import {groups} from './directory.js'
import {options,score,barriers} from './model.js'
const links={'Photo walks':['Running','Photography','Walking','Trekking','Cinema'],'Video editing':['Cinema','Photography','Short films'],'Film club':['Cinema','Book club'],'Route mapping':['Running','Motorcycle touring','Trekking','Cycling'],'Local history walks':['Walking','Photography','Trekking'],'Photo essays':['Photography','Writing'],'Travel journaling':['Trekking','Motorcycle touring'],'Storyboarding':['Short films','Sketching','Video editing'],'Short films':['Photography','Cinema','Video editing'],'Birdwatching':['Photography','Walking'],'Food styling':['Photography','Cooking'],'Field recording':['Cinema','Singing'],'Group walks':['Walking','Running'],'Telugu storytelling':['Cinema','Writing'],'Calisthenics':['Running','Gentle mobility'],'Heritage sketching':['Sketching','Local history walks'],'Data visualisation':['Creative coding','Route mapping']}
const lower=x=>x.trim().toLowerCase()
const catalog=new Map(options.map(o=>[o[0],o]))
export function discover(j){
 const covered=coverage(j)
 const f=j.fit,known=new Map(j.hobbies.map(x=>[lower(x.name),x]))
 const active=j.hobbies.filter(h=>['Active','Seasonal'].includes(h.status)&&(score(h.ratings)??6)>=6)
 const order=(a,b)=>b.value-a.value||a.min-b.min
 const branches=groups.map(({id,label,near,items})=>{
 const same=active.filter(h=>items.some(x=>lower(x.name)===lower(h.name)))
 const rows=items.map(({name,trial})=>{
 const o=catalog.get(name),[,g,s,e,min,c,co,sp]=o,h=known.get(lower(name))
 const issues=barriers(j,o)
 if(h?.status==='Retired')issues.push('Retired')
 const linked=active.filter(x=>links[name]?.some(v=>lower(v)===lower(x.name)))
 const goal=f.filled?(g===f.goal?30:s===f.goal?20:0):0
 const interest=f.curious.split(',').some(x=>x.trim()&&lower(name).includes(lower(x)))
 const relevance=goal+Math.min(3,linked.length)*8+Math.min(2,same.length)*3+Number(interest)*20+Number(f.company===co)*4
 const benefit=utility(j,name,h,covered)
 const value=70*benefit.fraction+30*relevance/84
 const planned=j.ideas.some(v=>lower(v)===lower(name))
 return {id,name,trial,g,s,e,min,c,co,sp,h,issues,planned,value,linked,goal,benefit,free:!h&&!issues.length&&benefit.raw>0}
 }).sort((a,b)=>Number(b.free)-Number(a.free)||order(a,b))
 return {id,label,near,rows,same,count:rows.filter(x=>x.free).length}
 })
 const choices=branches.flatMap(b=>b.rows).filter(x=>x.free&&!x.planned).sort(order)
 return {branches,choices}
}
