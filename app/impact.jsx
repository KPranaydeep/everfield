'use client'
import React,{useState} from 'react'
import {SlidersHorizontal} from 'lucide-react'
import {dims,priorities,defaultPriorities,utility,net,rupees,observed,coverage,reviewAdvice,cue,result,mapFor} from './value'
import {today} from './model'
export function Benefits({benefit}){
 return <div className="benefits">{benefit.labels.map(x=><span key={x.id}>{x.name}{benefit.actual[x.id]>0?' ✓':''}</span>)}{!benefit.labels.length&&<small>No positive match for the chosen priorities.</small>}</div>
}
export function Rationale(){
 return <details className="valueWhy"><summary>How value is estimated</summary>
 <p>Each hobby starts with a few possible benefits. A direct opportunity earns 2 points and a secondary one earns 1. Multiply by your priority for that area. A direct rating means you can deliberately pursue that benefit, with no guarantee of success.</p>
 <p>The strongest three weighted benefits count, along with every reported drawback. The maximum is twice your three highest priorities added together. A zero or negative result removes a hobby from suggestions. Ratings you enter replace estimates for those areas. A blank stays unknown.</p>
 <p>Check marks on benefit tags show results you reported. Other tags are possibilities. Career skills and creative work earn no automatic cash in your journal.</p>
 <p>Value contributes up to 70 points and personal fit up to 30. Discover gives half credit for benefits already strongly represented by active hobbies. The finder in Preferences evaluates each hobby on its own. These are planning rules, not measured probabilities.</p></details>
}
export function Priorities({j,patch}){
 const p=priorities(j),covered=coverage(j)
 return <><p>Choose what matters this year. Set 0 to ignore an area, 1 for normal priority or up to 5 for greater importance.</p>
 <small>A check mark shows a strong match with an active hobby. This includes estimates until you record results.</small>
 <div className="priorityRows">{dims.map(([code,title,example],i)=><label key={code}>
 <span><b className={covered[i]?'represented':''}>{covered[i]?'✓ ':''}{title}</b><small>{example}</small></span>
 <select aria-label={title+' priority'} value={p[i]} onChange={e=>patch({priorities:p.map((n,k)=>k===i?+e.target.value:n)})}>{[0,1,2,3,4,5].map(n=><option key={n}>{n}</option>)}</select></label>)}</div>
 {!p.some(Boolean)&&<p role="status">Choose at least one priority before saving.</p>}
 <button type="button" className="link" onClick={()=>patch({priorities:[...defaultPriorities]})}>Reset to suggested priorities</button>
 <Rationale/></>
}
export function Impact({j,h,update}){
 const [more,expand]=useState(false)
 const base=mapFor(h.name),actual=observed(h),values=h.outcomes||Array(12).fill(null)
 const change=part=>update({...part,checked:today()})
 const selected=dims.map((_,i)=>i).filter(i=>more||base[i]||actual[i]!==null||i<3)
 return <details className="impact">
 <summary>What did this hobby give you?<small>{result(h)||'Record results across 12 areas'}</small></summary>
 <p>Think about the past 90 days. Record only changes you noticed, including costs. Leave anything uncertain blank.</p>
 {cue(h.name)&&<p className="cue">{cue(h.name)}</p>}
 <div className="grid2">{[['returns','Earned or saved (₹)'],['spent','Spent (₹)']].map(([k,title])=><label key={k}>{title}<input min="0" max="10000000000" step="0.01" type="number" inputMode="decimal" placeholder="Unknown" value={h[k]??''} onChange={e=>change({[k]:e.target.value===''?null:+e.target.value})}/></label>)}</div>
 <small>{net(h)===null?'Use actual receipts or purchases you avoided.':'Net '+rupees(net(h))+' · '+(net(h)>0?'Helped':net(h)<0?'Cost':'No change')} Enter both figures if available. One blank is treated as ₹0. The sign of the net amount sets the money rating.</small>
 <div className="priorityRows outcomes">{selected.map(i=><label key={i}><span>{dims[i][1]}<small>{base[i]===2?'Direct potential':base[i]===1?'Secondary potential':'Your observation'}</small></span>
 <select aria-label={dims[i][1]+' outcome'} disabled={i===0&&net(h)!==null} value={actual[i]??''} onChange={e=>change({outcomes:values.map((x,k)=>i===k?(e.target.value===''?null:+e.target.value):x)})}><option value="">Unknown</option><option value="2">Helped a lot</option><option value="1">Helped</option><option value="0">No change</option><option value="-1">Hurt</option><option value="-2">Hurt a lot</option></select>
 </label>)}</div>
 {selected.length<12&&<button type="button" className="link" onClick={()=>expand(true)}>Show all 12 areas</button>}
 <label>What changed?<textarea placeholder="We walked together four Sundays and caught up without phones." maxLength="300" value={h.proof||''} onChange={e=>change({proof:e.target.value})}/></label>
 <b>{reviewAdvice(j,h)}</b><small>{h.checked?'Last updated '+h.checked+' · ':''}Based on recorded outcomes weighted by priority. Your enjoyment rating stays separate.</small>
 </details>
}
export function LifeSummary({j,open}){
 const active=j.hobbies.filter(h=>h.status==='Active')
 const p=priorities(j)
 const core=dims.map(([,name],i)=>({name,i})).filter(x=>p[x.i]>0).sort((a,b)=>p[b.i]-p[a.i]).slice(0,3)
 return <section className="lifeSummary"><div className="aRow"><h2>What you gain</h2><button className="link" onClick={()=>open('Life priorities')}><SlidersHorizontal/>12 priorities</button></div>
 <div className="lifeGrid">{core.map(({name,i})=>{
 const positive=active.filter(h=>observed(h)[i]>0)
 const cost=active.filter(h=>observed(h)[i]<0)
 const possible=active.filter(h=>mapFor(h.name)[i]&&observed(h)[i]===null)
 return <div key={i}><b>{name}</b>
 <small>{positive.length?'Reported benefit · '+positive.map(h=>h.name).join(', '):possible.length?'Possible · '+possible.map(h=>h.name).join(', '):'No benefit recorded'}</small>
 {!!cost.length&&<small className="cost">Trade-off · {cost.map(h=>h.name).join(', ')}</small>}</div>})}</div>
 <details><summary>View all 12 areas</summary>{dims.map(([,name],i)=><div className="aRow lifeArea" key={i}><b>{name} · {p[i]}</b><small>{active.map(h=>{const a=observed(h)[i];return a!==null?h.name+' ('+(a>0?'helped':a<0?'hurt':'unchanged')+')':mapFor(h.name)[i]?h.name+' (possible)':''}).filter(Boolean).join(', ')||'Open'}</small></div>)}<p>Open a hobby and choose “What did this hobby give you?” to replace guesses with your observations. One hobby can cover several areas. You can leave gaps.</p></details></section>
}
