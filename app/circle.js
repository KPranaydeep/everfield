import {barriers,options,score,uid} from './model.js'
import {priorities} from './value.js'

export const emptyWeek=()=>({reading:0,connection:0,notes:0,talks:0,recall:0,applied:0,note:''})
export const addDays=(iso,n)=>new Date(Date.parse(iso+'T00:00:00Z')+86400000*n).toISOString().slice(0,10)
export const elapsed=(start,now)=>Math.floor((Date.parse(now)-Date.parse(start))/86400000)
export const currentWeek=(start,now)=>Math.min(12,Math.max(0,Math.floor(elapsed(start,now)/7)))
export const asTime=n=>[Math.floor(n/60)?Math.floor(n/60)+'h':'',n%60?n%60+'m':''].filter(Boolean).join(' ')||'0m'
export const weekly=j=>{
 const minutes=Math.floor(Math.min(j.hours,7)*60)
 const slots=Math.floor(minutes/30)
 const mix=Array.from({length:slots},(_,i)=>[0,1,0,2,0,1,0,1,0,2,1,0,2,1][i])
 const blocks=[0,1,2].map(k=>mix.filter(x=>x===k).length)
 const matches=(names)=>j.fit.exclude.toLowerCase().split(',').some(q=>q.trim()&&names.some(n=>n.toLowerCase().includes(q.trim())))
 const blocked=n=>barriers(j,options.find(o=>o[0]===n)).length>0||j.hobbies.some(h=>h.status==='Retired'&&h.name.toLowerCase()===n.toLowerCase())
 const skip=blocked('Book club')||matches(['Reading','Reading circle','Nonfiction'])||j.fit.company===1
 const walk=!blocked('Group walks')&&!matches(['Walking'])
 const write=!blocked('Journaling')&&!matches(['Reflective journaling'])
 return {blocks,skip,walk,write}
}
export function startTrial(j,day){
 if(weekly(j).skip||j.circle)throw Error('Review your preferences first.')
 const club={id:uid(),name:'Book club',category:'Social',art:'auto',level:0,ratings:[],rated:'',added:day,rhythm:'One shared passage each week',status:'Experiment',note:''}
 const known=j.hobbies.some(h=>['book club','reading circle'].includes(h.name.trim().toLowerCase()))
 return {...j,hobbies:known?j.hobbies:[...j.hobbies,club],circle:{start:day,weeks:Array(13).fill(null),contacts:null,spent:null,returns:null,ratings:Array(5).fill(null),decision:'Pending',reflection:''}}
}
export function results(j){
 const t=j.circle,w=priorities(j),entries=t.weeks.filter(Boolean)
 const total=k=>entries.reduce((n,r)=>n+r[k],0)
 const hours=total('reading')+total('connection')+total('notes')
 const fit=t.ratings.includes(null)?null:score(t.ratings)
 const ratio=(n,d)=>Math.min(1,n/d)
 const learning=(ratio(total('recall'),20)+ratio(total('applied'),5))/2
 const social=(ratio(total('talks'),10)+ratio(t.contacts,2))/2
 const weight=w[4]+w[6]
 const value=entries.length&&weight&&(!w[6]||t.contacts!==null)?10*(learning*w[4]+social*w[6])/weight:null
 const overall=value===null||fit===null?null:Math.round((value*70+fit*30)+1e-9)/100
 return {total,hours,count:entries.length,value,fit,overall}
}
