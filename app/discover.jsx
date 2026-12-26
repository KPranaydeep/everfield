'use client'
import React,{useState} from 'react'
import {Camera,Footprints,Mountain,TreePine,Palette,Music,Users,Dices,BookOpen,Monitor,Coffee,Landmark,Search,SlidersHorizontal,Compass,Map,Bookmark} from 'lucide-react'
import {Benefits,Rationale} from './impact'
import {dims,priorities,cue} from './value'
import {discover} from './paths'
import {fitness,money,company,spaces,goals,categories} from './model'
const icons=[Footprints,Mountain,Camera,TreePine,Palette,Music,Users,Dices,BookOpen,Monitor,Coffee,Landmark]
export default function Discover({j,open,edit}){
 const [area,selectArea]=useState(-1)
 const [id,set]=useState(-1),[text,search]=useState(''),[filter,change]=useState('All'),[picked,pick]=useState('')
 const {branches,choices}=discover(j),current=branches[id],q=text.trim().toLowerCase(),best=choices[0],f=j.fit
 const index=!current&&!q&&filter==='All'&&area===-1
 const list=(current?[current]:branches).flatMap(b=>b.rows.filter(r=>(area===-1||r.benefit.values[area]>0)&&(!q||[r.name,b.label,r.trial,goals[r.g],goals[r.s]].join(' ').toLowerCase().includes(q))&&(filter==='All'||(filter==='New fits'?r.free:filter==='Logged'?r.h:r.planned)))).sort((a,b)=>Number(b.name===picked)-Number(a.name===picked)||Number(b.free)-Number(a.free)||b.value-a.value)
 function visit(k,name=''){
 selectArea(-1);set(k);pick(name);search('');change('All')
 requestAnimationFrame(()=>document.getElementById('atlas')?.scrollIntoView())
 }
 function reason(r){
 const same=branches[r.id].same
 return r.linked.length?'Connects '+r.linked.map(h=>h.name).join(' + ')+'.':same.length?'Shares a cluster with '+same.map(h=>h.name).join(' and ')+'.':r.goal?'Supports your goal of '+goals[f.goal].toLowerCase()+'.':'Fits the time, effort and spending limits above.'
 }
 function plan(r){
 const ideas=[...j.ideas],i=ideas.findIndex(x=>!x.trim())
 if(i<0)return open('Choose an experiment',{name:r.name})
 ideas[i]=r.name;open('Year plan',{...j,ideas})
 }
 return <section id="atlas">
 <div className="aRow"><div><div className="eyebrow"><Compass/>12 clusters · 96 hobbies</div><h1>Discovery map</h1></div>
 <button className="outline" onClick={()=>open('Hobby finder')}><SlidersHorizontal/>Preferences</button></div>
 <small>{j.hours} h/week · {f.filled?'Your limits':'Starter limits'} · {f.minutes} min/session · {fitness[Math.min(f.effort,!f.energy||!f.recovery?1:3)]} · {money[f.budget]}</small>
 <div className="valueFilter"><select aria-label="Filter by life dimension" value={area} onChange={e=>{selectArea(+e.target.value);pick('')}}><option value="-1">All 12 life areas</option>{dims.map(([,n],i)=><option key={n} value={i}>{n} · {priorities(j)[i]}</option>)}</select><button className="link" onClick={()=>open('Life priorities')}>Edit priorities</button></div>
 {index&&best&&<div className="pick"><div className="eyebrow">Next experiment · {best.min} min</div><h2>{best.name}</h2><Benefits benefit={best.benefit}/><p>{cue(best.name)||best.trial}</p>
 <div className="row"><button className="solid" onClick={()=>plan(best)}><Bookmark/>Plan to try</button><button className="link" onClick={()=>visit(best.id,best.name)}>Explore cluster</button></div></div>}
 {index&&!best&&<p className="info">No unplanned new hobby fits these settings. Browse all clusters or check Preferences.</p>}
 {current&&<section className="info"><button className="link" onClick={()=>visit(-1)}><Map/>All clusters</button>
 <h2>{current.label}</h2><small>{current.count} new fits · Related clusters</small>
 <div className="row neighbors">{current.near.map(k=><button className="outline" onClick={()=>visit(k)} key={k}>{branches[k].label}</button>)}</div></section>}
 <div className="aRow filters"><div className="search"><Search/><input type="search" value={text} placeholder={current?'Search this cluster':'Search all 96 hobbies'} aria-label="Search hobbies" onChange={e=>search(e.target.value)}/></div>
 <div className="segments">{['All','New fits','Logged','Planned'].map(x=><button key={x} aria-pressed={filter===x} onClick={()=>change(x)}>{x}</button>)}</div></div>
 {index?<><div className="aRow"><h2>Browse clusters</h2><small>New fits / total</small></div>
 <div className="branches">{[...branches].sort((a,b)=>(b.count?b.rows[0].value:-1)-(a.count?a.rows[0].value:-1)).map(b=>{
 const Icon=icons[b.id]
 return <button key={b.id} className={'branch tone'+b.id%4} onClick={()=>visit(b.id)}><div><Icon/><span>{b.count} / {b.rows.length}</span></div><strong>{b.label}</strong><small>{b.rows.slice(0,2).map(r=>r.name).join(' · ')}</small></button>})}</div></>:<>
 <div className="aRow"><h3>{list.length} {list.length===1?'hobby':'hobbies'}</h3><button className="link" onClick={()=>visit(-1)}>Reset map</button></div>
 {!list.length&&<p>No directory results. Try another cluster or clear the filter. Custom hobbies remain in This year.</p>}
 {list.map(r=><details className="entry" key={r.name} open={picked===r.name||list.length===1?true:undefined}>
 <summary><span>{r.h?.status||(r.issues.length?'Outside limits':r.planned?'Planned':r.free?'Fits':'Low priority')}</span>{r.name}<small>{r.min} min · {fitness[r.e]}{!current?' · '+branches[r.id].label:''}</small></summary>
 <Benefits benefit={r.benefit}/><small>{goals[r.g]} + {goals[r.s]} · {company[r.co]} · {spaces[r.sp]} · {money[r.c]}</small>
 <p>{r.issues.length?r.issues.join(' · '):r.h?'In your journal · '+r.h.status:r.free?reason(r):'No positive benefit under current priorities.'}</p>
 <p><b>First session</b><br/>{r.trial}</p>{cue(r.name)&&<p><b>Test the benefit</b><br/>{cue(r.name)}</p>}
 <div className="row">{r.free&&<button className="solid" onClick={()=>r.planned?open('Year plan'):plan(r)}>{r.planned?'View year plan':'Plan to try'}</button>}
 {r.h||!r.issues.length?<button className="outline" onClick={()=>edit(r.h||{name:r.name,category:categories[r.g],rhythm:r.min+' min per session',note:r.trial})}>{r.h?'Edit hobby':'Log as tried'}</button>:<button className="outline" onClick={()=>open('Hobby finder')}>Check preferences</button>}
 {!current&&<button className="link" onClick={()=>visit(r.id,r.name)}>{branches[r.id].label}</button>}</div></details>)}</>}
 <Rationale/><details className="explain"><summary>How does this map choose?</summary>
 <p>The suggested trial excludes logged and planned hobbies. It checks your session length, total weekly hours, monthly budget, setting, effort, recovery, skipped activities and any equipment limits you supplied. Use time you actually have free in Preferences. Costs assume you have the basics.</p>
 <p>Value accounts for 70% of the recommendation. The other 30% scales the following fit points out of 84. A saved goal adds 30 points for a primary match or 20 for a secondary one. A named interest adds 20. Links to current hobbies add 8 each up to 24, shared clusters add 3 per hobby up to 6, and preferred company adds 4. Ties favour shorter trials. Links use active or seasonal hobbies rated at least 6 or unrated. The finder in Preferences can also suggest your existing hobbies.</p>
 <p>New fits include planned ideas until you log them. Each hobby has one home cluster. Related links take you to another group. You decide when an experiment becomes meaningful.</p></details>
 </section>
}
