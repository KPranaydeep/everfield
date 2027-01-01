import {circleSchema} from './trial-schema.js'
import {defaultPriorities,utility} from './value.js'
import {additions} from './directory.js'
import {z} from 'zod'
export const categories=['Physical','Creative','Recreational','Social','Intellectual','Other']
export const states=['Active','Seasonal','Experiment','Paused','Retired']
export const levels=['Explored','Meaningful','Deep','Lifelong']
export const weights=[35,25,15,15,10]
export const criteria=['Enjoyment','Desire to return','Satisfaction afterward','Fit with daily life','Affordability']
export const phases=[
[28,30,'3',3,'Explore'],[31,35,'3',2,'Build skills'],[36,40,'2–3',1,'Protect time'],[41,45,'3',1,'Develop mastery'],[46,50,'3',1,'Rediscover'],[51,55,'3',1,'Follow curiosity'],[56,60,'3–4',1,'Adapt routines'],[61,65,'4',1,'Reinvent'],[66,70,'4',1,'Find community'],[71,75,'3',1,'Stay independent'],[76,80,'3',1,'Keep connecting'],[81,Infinity,'2–3',1,'Enjoy the process']]
export const score=r=>r?.length?Math.round(r.reduce((s,x,i)=>s+x*weights[i],0))/100:null
export const advice=n=>n===null?'Unrated':n>=8?'Deepen':n>=6?'Continue':n>=4?'Reduce or pause':'Consider retiring'
export const today=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(v=>String(v).padStart(2,'0')).join('-')}
export function cycle(birth,day=today()){
 if(!birth)return {}
 const date=y=>y+(birth.slice(4)==='-02-29'&&new Date(Date.UTC(y,1,29)).getUTCMonth()===2?'-02-28':birth.slice(4))
 const year=Number(day.slice(0,4))
 const start=year-Number(day<date(year))
 return {start:date(start),next:date(start+1),age:start-Number(birth.slice(0,4))}
}
export const uid=()=>Math.random().toString(36).slice(2)+Date.now().toString(36)
export function initial(){
 return {version:1,priorities:[...defaultPriorities],fit:{...defaults},birth:'',height:'',weight:'',hours:0,ideas:['',''],reviews:[],hobbies:[]}
}
const day=z.string().date()
const currency=z.number().finite().min(0).max(1e10).nullable().optional()
const hobby=z.object({outcomes:z.array(z.number().int().min(-2).max(2).nullable()).length(12).optional(),spent:currency,returns:currency,proof:z.string().max(300).optional(),checked:day.optional(),id:z.string().min(1).max(80),name:z.string().trim().min(1).max(60),category:z.enum(categories),rhythm:z.string().max(80),status:z.enum(states),level:z.number().int().min(0).max(3),art:z.enum(['shoe','camera','reel','auto']),ratings:z.union([z.tuple([]),z.array(z.number().int().min(0).max(10)).length(5)]),note:z.string().max(600),rated:day.or(z.literal('')),added:day})
const measure=z.string().max(8).refine(x=>x===''||(+x>0&&+x<=999))
const base=z.object({priorities:z.array(z.number().int().min(0).max(5)).length(12).refine(a=>a.some(Boolean)).default(()=>[...defaultPriorities]),fit:z.object({gear:z.string().max(60).default(''),minHeight:measure.default(''),maxHeight:measure.default(''),maxWeight:measure.default(''),goal:z.number().int().min(0).max(4),effort:z.number().int().min(0).max(3),energy:z.number().int().min(0).max(2),recovery:z.number().int().min(0).max(2),budget:z.number().int().min(0).max(3),minutes:z.number().int().min(10).max(1440),company:z.number().int().min(0).max(2),space:z.number().int().min(0).max(2),avoid:z.boolean(),curious:z.string().max(200),exclude:z.string().max(200),filled:z.boolean()}),birth:day.or(z.literal('')),height:measure,weight:measure,hours:z.number().min(0).max(168),ideas:z.array(z.string().max(80)).length(2),hobbies:z.array(hobby).max(500).refine(h=>new Set(h.map(x=>x.id)).size===h.length)})
export const schema=base.extend({circle:circleSchema.optional(),version:z.literal(1),reviews:z.array(base.extend({start:day,saved:day,age:z.number().int().min(0).max(500),reflection:z.string().max(1500),plan:z.string().max(1500)})).max(500)})
export const goals=['Movement','Creativity','Relaxation','Connection','Learning']
export const fitness=['Mostly seated','Gentle movement','Moderate effort','Vigorous effort']
export const money=['No new spending','Up to ₹500','Up to ₹2,000','Flexible']
export const company=['Either','Solo','Together']
export const spaces=['Anywhere','Indoors','Outdoors']
export const energy=['Low','Steady','High']
export const recovery=['Need more rest','Usually recovered','Well rested']
export const defaults={gear:'',minHeight:'',maxHeight:'',maxWeight:'',goal:0,effort:1,energy:1,recovery:1,budget:0,minutes:30,company:0,space:0,avoid:false,curious:'',exclude:'',filled:false}
// Name, primary and secondary goal, effort, minutes, spend, company, setting, impact, equipment fit
export const options=[
['Walking',0,2,1,15,0,1,2,0,'shoes'],['Running',0,2,3,25,0,1,2,1,'shoes'],['Photography',1,4,0,15,0,1,0],['Cinema',2,4,0,90,0,1,1],
['Birdwatching',2,4,1,20,0,1,2],['Sketching',1,2,0,15,0,1,0],['Trekking',0,3,2,120,2,2,2,1,'backpack'],['Cycling',0,4,2,35,2,1,2,0,'bike'],['Swimming',0,2,2,30,2,1,0],['Badminton',0,3,3,45,1,2,1,1,'shoes'],['Social dancing',3,0,2,30,1,2,1,1,'shoes'],['Chair dancing',0,1,0,10,0,1,1],['Gentle mobility',0,2,1,10,0,1,1],['Dance at home',0,1,2,20,0,1,1,1],
['Gardening',2,0,1,20,1,1,2],['Group walks',3,0,1,25,0,2,2],['Photo walks',1,0,1,20,0,1,2],['Film club',3,4,0,90,0,2,1],['Telugu storytelling',1,3,0,20,0,2,1],['Carrom',3,2,0,30,1,2,1],['Chess',4,3,0,20,0,2,1],['Stargazing',4,2,0,15,0,1,2],['Reading',4,2,0,15,0,1,1],['Short films',1,4,1,45,0,2,0],['Writing',1,2,0,10,0,1,1],['Journaling',2,1,0,10,0,1,1],['Language practice',4,3,0,10,0,1,0],['Origami',1,4,0,15,0,1,1],['Singing',1,2,0,10,0,1,1],['Book club',3,4,0,30,0,2,0],['Nature listening',2,4,0,10,0,1,2],['Local history walks',4,0,1,45,0,2,2],['Motorcycle touring',4,3,1,120,3,2,2,0,'bike'],['Puzzle solving',4,2,0,10,0,1,1],['Podcast club',3,4,0,15,0,2,0],...additions]
export function gearIssue(j){
 const f=j.fit
 if(!f.gear)return ''
 if(f.minHeight&&f.maxHeight&&+f.minHeight>+f.maxHeight)return 'Check the height range.'
 if(((f.minHeight||f.maxHeight)&&!j.height)||(f.maxWeight&&!j.weight))return 'A measurement is missing.'
 if((f.minHeight&&+j.height<+f.minHeight)||(f.maxHeight&&+j.height>+f.maxHeight)||(f.maxWeight&&+j.weight>+f.maxWeight))return 'Outside the equipment limits you supplied.'
 return ''
}
export function barriers(j,o){
 const [name,,,e,min,c,,sp,impact]=o,f=j.fit
 const issues=[]
 if(name===f.gear&&gearIssue(j))issues.push(gearIssue(j))
 if(e>f.effort)issues.push('Above your effort limit')
 if((!f.energy||!f.recovery)&&e>1)issues.push('Recovery or energy limit')
 if(min>j.hours*60)issues.push('Over weekly hours')
 if(min>f.minutes)issues.push('Over session time')
 if(c>f.budget)issues.push('Over budget')
 if(f.avoid&&impact)issues.push('Impact or terrain')
 if(sp&&f.space&&f.space!==sp)issues.push('Different location')
 if(f.exclude.toLowerCase().split(',').some(x=>x.trim()&&name.toLowerCase().includes(x.trim())))issues.push('On your skip list')
 return issues
}
export function rank(j,novel=false){
 const f=j.fit, limit=Math.min(f.effort,f.energy===0||f.recovery===0?1:3)
 const names=s=>s.toLowerCase().split(',').map(x=>x.trim()).filter(Boolean)
 const results=[]
 for(const o of options){
 const [name,g,s,e,min,c,co,sp,impact,equip]=o, key=name.toLowerCase()
 const h=j.hobbies.find(x=>x.name.toLowerCase()===key)
 if((novel&&h)||h?.status==='Retired'||barriers(j,o).length)continue
 const goal=g===f.goal?35:s===f.goal?22:0
 if(!goal)continue
 const match=!f.company||co===f.company
 const desire=names(f.curious).some(t=>key.includes(t))
 const points=[goal,25-5*Math.abs(limit-e),match?10:0,desire?15:0,Math.round(1.5*(score(h?.ratings)??5))]
 const benefit=utility(j,name,h)
 if(benefit.raw<=0)continue
 const fitPoints=Math.round(.3*points.reduce((a,b)=>a+b,0)), benefitPoints=Math.round(70*benefit.fraction)
 results.push({name,category:categories[g],min,points,fitPoints,benefitPoints,benefit,value:fitPoints+benefitPoints,level:fitness[e],setting:sp?spaces[sp]:'Indoors or outdoors',cost:money[c],social:company[co],equip,existing:h?.id})
 }
 return results.sort((a,b)=>b.value-a.value)
}
