'use client'
import {Impact,LifeSummary,Priorities,Benefits,Rationale} from './impact'
import {reviewAdvice,result,priorities,dims,utility,cue} from './value'
import {Reading,TrialCard,TrialForm} from './reading'
import Discover from './discover'
import {HomeScreen,useInstall} from './home-screen'
import React,{useEffect,useState,useRef} from 'react'
import {LockKeyhole,Sprout,Settings,CloudCheck,CalendarDays,Plus,Ellipsis,Compass,Feather,Heart,TreePine,Footprints,Leaf,BookOpen,Mountain,Check,SlidersHorizontal,X,Download,Upload,Copy,CalendarPlus,NotebookPen,Archive,Lightbulb,Users,FileDown,Search,Star,Trash2,CloudOff,Flower2,Sun,ShieldCheck,CheckCircle2} from 'lucide-react'
import {schema,initial,cycle,today,uid,rank,gearIssue,options,phases,states,categories,levels,advice,score,criteria,weights,goals,fitness,money,company,spaces,energy,recovery} from './model'
import {brief,calendar,download} from './portable'
const fmt=date=>new Date(date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
const clean=j=>JSON.stringify(j,null,2)
import {seal,save as commit,unlock,isVault} from './vault'
const fallback={Physical:Footprints,Creative:Feather,Social:Users,Intellectual:BookOpen,Recreational:Sun,Other:Leaf}
const numbers=j=>levels.map((_,n)=>j.hobbies.filter(h=>h.level>=n).length)
const rate=h=>score(h.ratings)
function Field({label,value,on,options,...props}){
 return <label>{label}{options?<select value={value} onChange={e=>on(e.target.value)} {...props}>{options.map((s,i)=><option key={s} value={typeof value==='number'?i:s}>{s}</option>)}</select>:<input value={value} onChange={e=>on(e.target.value)} {...props}/>}</label>
}
function Progress({j}){
 const counts=numbers(j)
 return <div className="progress">{[Compass,Sprout,TreePine,Heart].map((Icon,i)=><div key={i}><div className={'symbol s'+i}><Icon/></div><div><small>{levels[i]}</small><div className="count">{counts[i]} <span>/ {[100,15,5,2][i]}</span></div></div></div>)}</div>
}
function Mood({data,update}){
 return <div className="grid2">
 <Field label="Height (cm) · optional" type="number" inputMode="decimal" min=".1" max="999" step=".1" value={data.height} on={height=>update({height})}/>
 <Field label="Weight (kg) · optional" type="number" inputMode="decimal" min=".1" max="999" step=".1" value={data.weight} on={weight=>update({weight})}/>
 </div>
}
function Choices({f,patch}){
 return <div className="grid2">{[['goal','Main goal',goals],['effort','Comfortable effort',fitness],['energy','Usual energy',energy],['recovery','Recovery lately',recovery],['space','Location',spaces],['company','Company',company],['budget','Monthly budget',money]].map(([k,label,options])=><Field label={label} key={k} value={f[k]} on={v=>patch({[k]:+v})} options={options}/>)}<Field label="Minutes per session" type="number" min="10" max="1440" required value={f.minutes} on={v=>patch({minutes:+v})}/>
 <label className="check wide"><input type="checkbox" checked={f.avoid} onChange={e=>patch({avoid:e.target.checked})}/>Avoid impact or uneven terrain</label></div>
}
function Recommendation({j,novel,choose}){
 const result=rank(j,novel), best=result[0]
 if(!best)return <div className="info">No positive match fits this goal and your limits. Try another goal or browse by life area in Discover. Keep your physical limits in place.</div>
 const {name,equip}=best
 return <section className="info match"><div className="eyebrow">{result[1]?.value===best.value?'Joint top match':'Top match'} · {best.value}/100</div><h3>{name}</h3><Benefits benefit={best.benefit}/><p>{cue(name)}</p>
 <p>{best.name} fits your goal of {goals[j.fit.goal].toLowerCase()} and your {j.fit.minutes}-minute window. {j.fit.energy===0||j.fit.recovery===0?'Your energy or recovery setting limits matches to gentle or seated options.':''}</p>
 <p>{best.min} min · {best.level} · {best.social} · {best.setting} · {best.cost}</p>
 <p>Value {best.benefitPoints}/70 · Fit {best.fitPoints}/30</p>
 {equip&&<p>Before starting, check {equip==='shoes'?'shoe size and comfort':equip==='bike'?'reach, seat height and rated load':'torso length and pack fit'}. {j.height||j.weight?'Your reference measurements are '+[j.height&&j.height+' cm',j.weight&&j.weight+' kg'].filter(Boolean).join(' and ')+'. ':''}Size alone cannot establish a safe fit.</p>}
 {result.length>1&&<p>Other matches · {result.slice(1,4).map(r=>r.name+' ('+r.value+')').join(', ')}</p>}
 {choose&&<button type="button" className="outline" onClick={()=>choose(best)}>{best.existing?'Review this hobby':'Try as experiment'}</button>}</section>
}
function Plan({j,age}){
 return <><h1>Lifetime plan</h1><p>Choose a few things you want to return to. Leave room to change your mind.</p><Progress j={j}/>
 <div className="columns"><section className="panel"><h2>Why these numbers?</h2>
 <p><b>3 active hobbies.</b> Give movement, making or learning, and rest or connection a place in your week. One hobby can serve several needs. Start with 6–8 hours in total if that fits.</p>
 <p><b>2 experiments a year.</b> Trying something every six months from 28 to 85 gives you 114 chances. Around 100 is a loose guide. Repeat a favourite whenever you like.</p>
 <p><b>15 meaningful pursuits.</b> Picture six short chapters of 3–12 months, four lasting 1–5 years, three lasting 5–20 years and two you might enjoy for decades. Five could grow deep, including those two lifelong favourites.</p>
 <p>Mark depth yourself when editing a hobby. Each level includes the ones before it. Retired hobbies still count. These are personal planning ideas, with no target to catch up on.</p>
 <h3>Every 90 days</h3><p>Rate each pursuit if it helps. Enjoyment carries 35%, wanting to return 25%, satisfaction and life fit 15% each, affordability 10%. Separately, record practical outcomes and costs. A positive weighted balance supports keeping a sustainable hobby. Revisit mixed outcomes and reconsider a negative balance. Leave untested benefits unknown.</p>
 <details><summary>Research behind the approach</summary><p>Studies on <a href="https://doi.org/10.1093/jcr/ucw021" target="_blank" rel="noreferrer">variety over time</a> and <a href="https://doi.org/10.1007/s11031-024-10069-y" target="_blank" rel="noreferrer">enjoyable passions</a> inform this approach. They do not establish an ideal count.</p></details></section>
 <section className="panel"><h2>By age</h2><p>“New” is for the whole age range. Adjust for your health, responsibilities and curiosity.</p><table><thead><tr>{['Age','Active','New','Focus'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{phases.map(([a,b,n,m,t])=><tr key={a} className={age>=a&&age<=b?'current':''}><td>{b===Infinity?'81+':a+'–'+b}</td><td>{n}</td><td>{m}</td><td>{t}</td></tr>)}</tbody></table><p>There is no deadline to start. Use the hobby finder to adjust for energy and comfort at any age.</p></section></div></>
}
function Modal({title,close,children}){
 const ref=useRef()
 useEffect(()=>{let d=ref.current;d.showModal();return ()=>d.close()},[])
 return <dialog ref={ref} onCancel={e=>{e.preventDefault();close()}} aria-label={title}><header><h2>{title}</h2><button className="icon" onClick={close} aria-label="Close"><X/></button></header>{children}</dialog>
}
export default function Journal({session,leave,installState}){
 const [draft,setDraft]=useState(null),[file,setFile]=useState(null)
 const [j,setJ]=useState(session.journal),[tab,setTab]=useState(()=>location.hash==='#reading-circle'?4:0),[modal,show]=useState(''),[d,D]=useState(null),[err,error]=useState(''),[msg,toast]=useState(''),[busy,setBusy]=useState(false),[novel,setNovel]=useState(false),[day,setDay]=useState(''),[off,setOff]=useState(false),[imported,setImport]=useState(null)
 const picker=useRef(),timer=useRef(),lock=useRef(false)
 function notify(s){clearTimeout(timer.current);toast(s);timer.current=setTimeout(()=>toast(''),3500)}
 useEffect(()=>{
 const navigate=()=>{setTab(location.hash==='#reading-circle'?4:0);window.scrollTo(0,0)}
 window.addEventListener('hashchange',navigate)
 const update=()=>setDay(today());update()
 const t=setInterval(update,30000)
 return ()=>{clearInterval(t);window.removeEventListener('hashchange',navigate)}
 },[])
 if(!day)return null
 const {age,start,next}=cycle(j.birth,day), existing=j.reviews.find(r=>r.start===start), active=j.hobbies.filter(h=>h.status==='Active')
 const phase=phases.find(([a,b])=>age>=a&&age<=b)
 const go=n=>{if(n===4||location.hash==='#reading-circle')history.replaceState(null,'',location.pathname+location.search+(n===4?'#reading-circle':''));setTab(n);window.scrollTo(0,0)}
 const open=(m,x=j)=>{D(x);error('');setDraft(null);show(m)}
 const close=()=>{if(!busy){show('');error('')}}
 const patch=x=>D(prev=>({...prev,...x}))
 const fit=x=>patch({fit:{...d.fit,...x}})
 const backup=()=>download(day+'-locked.json',session.raw)
 const exportDraft=async()=>download('draft-'+day+'-locked.json',await seal(session,draft))
 async function chooseFile(event){
  const f=event.target.files[0]
  event.target.value=''
  if(!f)return
  try{
   if(f.size>12000000)throw Error()
   const obj=JSON.parse(await f.text())
   if(isVault(obj)){setFile(obj);open('Unlock backup');return}
   setImport(schema.parse(obj));open('Restore backup?')
  }catch{error('Choose a valid Everfield JSON backup. No changes were made.')}
 }
 async function decryptFile(event){
  event.preventDefault()
  setBusy(true)
  try{
   const value=await unlock(file,event.target.elements.secret.value)
   setFile(null);setImport(value.journal);open('Restore backup?')
  }catch(e){error(e.message)}finally{setBusy(false)}
 }
 async function save(data,message='Changes saved',after){
 if(lock.current)return
 const r=schema.safeParse(data)
 if(!r.success){error('Please check your entries. '+r.error.issues[0].message);return}
 lock.current=true;setBusy(true);error('')
 try{
 setDraft(null)
 await commit(session,r.data)
 setJ(r.data);show('');notify(message);after?.()
 }catch(e){error(e.message);setDraft(r.data)}finally{lock.current=false;setBusy(false)}
 }
 const edit=(x={})=>open('Hobby details',{id:uid(),name:'',category:'Physical',art:'auto',level:0,ratings:[],rated:'',added:day,rhythm:'',status:'Experiment',note:'',...x})
 const birthday=()=>j.birth?open('Birthday review',{...j,reflection:existing?.reflection||'',plan:existing?.plan||''}):open('My profile')
 const buttons=(s,other)=><footer>{other}<button className="solid" disabled={busy}>{busy?'Saving…':s}</button></footer>
 const submit=fn=>e=>{e.preventDefault();fn()}
 function revise(){
 if(cycle(j.birth,today()).start!==start)return error('Your birthday year changed. Reopen the review.')
 const {reviews,...snapshot}=d
 const item={...snapshot,start,age,saved:day}
 const {reflection,plan,...current}=snapshot
 save({...current,reviews:[item,...reviews.filter(r=>r.start!==start)].sort((a,b)=>b.start.localeCompare(a.start))},'Birthday review saved',()=>go(2))
 }
 const card=h=>{
 const Icon=fallback[h.category]
 const due=h.rated&&(Date.parse(day)-Date.parse(h.rated))>=90*86400000
 return <button className={'card '+h.category} onClick={()=>edit(h)} key={h.id}><span className="tag">{h.status==='Active'?h.category:h.status}</span>
 <Ellipsis className="dots"/><strong>{h.name}</strong><small>{h.rhythm||'Set a routine'}</small>
 {rate(h)!==null&&<small>{due?'Review due':rate(h)+'/10 · Personal fit'}</small>}
 {h.art==='auto'?<Icon className="custom"/>:<span className={'art '+h.art}/>}</button>}
 const nav=['This year','Lifetime plan','Reviews','Discover']
 return <><header className="top"><div className="wrap bar">
 <button className="brand" onClick={()=>go(0)}><svg width="37" height="40" viewBox="0 0 40 44" fill="currentColor"><path d="M16 42Q14 22 30 9Q18 23 19 42M19 24Q2 24 3 7Q18 10 19 24M21 17Q20 4 36 1Q34 16 21 17M19 34Q23 19 38 21Q34 35 19 34M16 36Q5 36 2 24Q14 24 16 36"/></svg>Everfield</button>
 <nav>{[0,3,1,2].map(i=><button key={i} className={tab===i?'on':''} onClick={()=>go(i)}>{nav[i]}</button>)}</nav>
 <div className="tools"><button className="sync" onClick={()=>open('Data & backups')}><ShieldCheck/>{busy?'Saving':'Private'}</button><button className="icon" disabled={busy} onClick={leave} aria-label="Lock journal"><LockKeyhole/></button><button className="icon" aria-label="Settings" onClick={()=>open('Settings')}><Settings/></button></div>
 </div></header>
 <main className="wrap">
 {tab===4&&<Reading j={j} day={day} open={open} back={()=>go(0)}/>}
 {tab===0&&<>
 <section className="hero">
 <div className="eyebrow"><CalendarDays/>{!j.birth?'Annual hobby journal':'Age '+age+' · '+fmt(start)}</div>
 <h1>My hobby year</h1>
 <p>{!j.birth?'Set your birthday to start your annual review.':start===day&&!existing?'Happy birthday! Take a moment to reflect.':(existing?'Next review · '+fmt(next):'Review the year and choose what to keep.')}</p>
 <button className="solid" onClick={birthday}>{!j.birth?<CalendarPlus/>:<NotebookPen/>}{!j.birth?'Set birthday':existing?'Edit birthday review':'Start birthday review'}</button>
 </section>
 <TrialCard j={j} day={day} show={()=>go(4)}/>
 <div className="heading"><h2>My hobbies</h2><small className="badge">{active.length} active</small><div className="grow"/><button className="outline" onClick={()=>edit()}><Plus/>Add hobby</button></div>
 <div className="cards">{active.map(card)}</div>
 {!active.length&&<p>Choose Add hobby to record a favourite, or explore the discovery map.</p>}
 {j.hobbies.length!==active.length&&<><h3>Other pursuits</h3><div className="cards">{j.hobbies.filter(h=>h.status!=='Active').map(card)}</div></>}
 <LifeSummary j={j} open={open}/>
 <section className="finder"><Compass/><div><b>Discovery map</b><small>Explore 96 hobbies in 12 connected clusters.</small></div><button className="outline" onClick={()=>go(3)}>Explore map</button></section>
 <div className="heading"><h2>Lifetime progress</h2><div className="grow"/><button className="link" onClick={()=>go(1)}>View plan</button></div>
 <Progress j={j}/>
 <div className="heading"><h2>Plans for this year</h2><div className="grow"/><button className="link" onClick={()=>open('Year plan')}>Edit plan</button></div>
 <section className="panel"><b>{j.hours} hours a week · {phase?.[2]||3} active suggested</b><p>{j.ideas.map((v,i)=>(i?'Second':'First')+' experiment · '+(v||'Open')).join('   /   ')}</p><small>You can change your weekly hours, routines and experiments at any time.</small></section>
 </>}
 {tab===3&&<Discover j={j} open={open} edit={edit}/>}
 {tab===1&&<Plan j={j} age={age}/>}
 {tab===2&&<><h1>Birthday reviews</h1><p>{j.birth?'Your year begins on '+fmt(start)+'. Next birthday · '+fmt(next):'Set your birthday to open a new journal entry each year.'}</p>
 <div className="row"><button className="solid" onClick={birthday}><NotebookPen/>{!j.birth?'Set birthday':existing?'Edit this year':'Start review'}</button>{j.birth&&<button className="outline" onClick={()=>calendar(j)}><CalendarPlus/>Yearly reminder</button>}<button className="outline" onClick={()=>open('Model briefing')}><Copy/>Optional AI review</button></div>
 {j.reviews.length===0&&<div className="panel empty"><BookOpen size={36}/><h2>Your first chapter</h2><p>Each review keeps your decisions, measurements and ideas together. Come back on your birthday to compare years.</p></div>}
 {j.reviews.map(r=><article className="panel" key={r.start}><small>{fmt(r.start)} · Saved {fmt(r.saved)}</small><h2>Age {r.age}</h2>
 <details><summary>Priorities that year</summary><p>{dims.map(([,n],i)=>n+' '+priorities(r)[i]).join(' · ')}</p></details><p>{r.reflection}</p><b>{r.plan}</b><p>{r.hours} hours/week {r.height&&' · '+r.height+' cm'} {r.weight&&' · '+r.weight+' kg'}</p>
 <details><summary>Hobbies and experiments ({r.hobbies.length})</summary>{r.hobbies.map(h=><p key={h.id}><b>{h.name}</b> · {h.status} · {levels[h.level]} · {h.rhythm} · {rate(h)??'Unrated'}<br/>{result(h)} {h.proof}<br/>{h.note}</p>)}<p>Ideas · {r.ideas.filter(Boolean).join(', ')||'Open'}</p>{r.fit.filled&&<Recommendation j={r}/>}</details></article>)}</>}
 <div className="bottom"><button onClick={()=>open('My profile')}>My profile</button><button onClick={()=>open('Data & backups')}>Data & backups</button><button onClick={()=>open('Model briefing')}>AI briefing</button></div>
 </main>
 {modal&&<Modal key={modal} title={modal} close={close}>
 <TrialForm {...{modal,j,d,day,patch,save,buttons,submit}}/>
 {modal==='Life priorities'&&<form onSubmit={submit(()=>{if(!priorities(d).some(Boolean))return error('Select at least one life priority.');save(d,'Priorities saved')})}><Priorities j={d} patch={patch}/>{buttons('Save priorities')}</form>}
 {modal==='Home screen'&&<HomeScreen state={installState}/>}
 {modal==='Settings'&&<div className="menu">
 <button onClick={()=>open('Home screen')}><Download/>Home screen</button>
 <button onClick={leave}><LockKeyhole/>Lock journal</button>
 {[[Settings,'My profile'],[SlidersHorizontal,'Life priorities'],[CalendarDays,'Year plan'],[Compass,'Hobby finder'],[Archive,'Data & backups'],[Copy,'Model briefing']].map(([Icon,title])=><button key={title} onClick={()=>open(title)}><Icon/>{title}</button>)}
 {j.birth&&<button onClick={()=>calendar(j)}><CalendarPlus/>Download yearly reminder</button>}</div>}
 {modal==='My profile'&&<form onSubmit={submit(()=>save(d,'Profile saved'))}>
 <Field label="Date of birth" type="date" required min="1800-01-01" max={day} value={d.birth} on={birth=>patch({birth})}/>
 <p>{d.birth&&d.birth<=day?'Age '+cycle(d.birth,day).age+' · Next birthday '+fmt(cycle(d.birth,day).next):'Your birthday starts each journal year.'} {d.birth.endsWith('02-29')?'In non-leap years, use 28 February.':''}</p>
 <Mood data={d} update={patch}/><small>Use these for equipment fit. Set effort and recovery in Discover.</small>
 <Field label="Hours available per week" type="number" required min="0" max="168" step=".5" value={d.hours} on={v=>patch({hours:+v})}/>
 {buttons('Save profile')}</form>}
 {modal==='Choose an experiment'&&<><p>You have two ideas already. Choose one to replace with {d.name}, then save your plan.</p><div className="menu">{j.ideas.map((x,i)=><button key={i} onClick={()=>open('Year plan',{...j,ideas:j.ideas.map((v,k)=>k===i?d.name:v)})}>Replace {x}</button>)}</div></>}
 {modal==='Year plan'&&<form onSubmit={submit(()=>save(d))}>
 <p>Start with 6–8 hours if that suits you. Choose up to two things to try, one each half of the year. Add them to your hobbies when you try them.</p>
 <Field label="Hours each week" type="number" required min="0" max="168" step=".5" value={d.hours} on={v=>patch({hours:+v})}/>
 <Ideas d={d} patch={patch}/>{buttons('Save plan')}</form>}
 {modal==='Hobby details'&&<form onSubmit={submit(()=>{
 if(j.hobbies.some(h=>h.id!==d.id&&h.name.toLowerCase()===d.name.trim().toLowerCase()))return error('That hobby already exists. Edit it to resume.')
 const entry={...d,art:d.name.toLowerCase()==='running'?'shoe':d.name.toLowerCase()==='photography'?'camera':d.name.toLowerCase()==='cinema'?'reel':'auto'}
 save({...j,hobbies:j.hobbies.some(h=>h.id===d.id)?j.hobbies.map(h=>h.id===d.id?entry:h):[...j.hobbies,entry]})})}>
 <Field label="Hobby" required maxLength="60" value={d.name} on={name=>patch({name})}/>
 <div className="grid2"><Field label="Category" options={categories} value={d.category} on={category=>patch({category})}/><Field label="Status" options={states} value={d.status} on={status=>patch({status})}/></div>
 <Field label="Routine" value={d.rhythm} maxLength="80" placeholder="Once a week" on={rhythm=>patch({rhythm})}/>
 <Field label="Depth reached" value={levels[d.level]} options={levels} on={v=>patch({level:levels.indexOf(v)})}/>
 <Benefits benefit={utility(j,d.name,d)}/><Impact j={j} h={d} update={patch}/>
 <div className="ratings"><h3>Enjoyment & sustainability</h3>
 <small>{d.rated?'Last rated '+fmt(d.rated):'Optional · Rate from 0 to 10 whenever you’re ready.'}</small>
 {rate(d)===null?<button className="outline" type="button" onClick={()=>patch({ratings:[5,5,5,5,5],rated:day})}><Star/>Rate this hobby</button>:<>
 {criteria.map((s,i)=><label className="slider" key={s}>{s} · {weights[i]}%<input type="range" min="0" max="10" value={d.ratings[i]} onChange={e=>patch({ratings:d.ratings.map((x,k)=>i===k?+e.target.value:x),rated:day})}/><b>{d.ratings[i]}</b></label>)}
 <b>{rate(d)}/10 · Personal fit</b><button type="button" className="link" onClick={()=>patch({ratings:[],rated:''})}>Clear rating</button></>}
 </div>
 <label>Notes<textarea value={d.note} maxLength="600" onChange={e=>patch({note:e.target.value})}/></label>
 {buttons('Save hobby',j.hobbies.some(h=>h.id===d.id)&&<button type="button" className="danger" onClick={()=>open('Remove hobby?',d)}><Trash2/>Remove</button>)}</form>}
 {modal==='Remove hobby?'&&<><p>Remove {d.name} from current and lifetime counts? Saved birthday reviews stay intact. To keep it in your totals, mark it retired instead.</p><footer><button className="outline" onClick={()=>edit(d)}>Go back</button><button className="solid" onClick={()=>save({...j,hobbies:j.hobbies.filter(h=>h.id!==d.id)})}>Remove</button></footer></>}
 {modal==='Hobby finder'&&<form onSubmit={submit(()=>save({...d,fit:{...d.fit,filled:true}},'Preferences saved'))}>
 <p>Choose what feels realistic lately. Change any answer to see a new recommendation.</p>
 <Choices f={d.fit} patch={fit}/>
 <details><summary>Measurements & equipment limits</summary>
 <Mood data={d} update={patch}/><p>Optional. Use the maker’s stated user height range or maximum user weight for one activity, such as a particular bicycle. Leave unknown limits empty. A total load rating includes more than your body weight and cannot be used here.</p>
 <label>Activity with specific equipment<select value={d.fit.gear} onChange={e=>fit({gear:e.target.value,minHeight:'',maxHeight:'',maxWeight:''})}><option value="">No equipment limits</option>{options.map(([n])=><option key={n}>{n}</option>)}</select></label>
 {d.fit.gear&&<>{[['minHeight','Minimum height (cm)'],['maxHeight','Maximum height (cm)'],['maxWeight','Maximum user weight (kg)']].map(([k,t])=><Field key={k} label={t} type="number" min=".1" step=".1" max="999" value={d.fit[k]} on={v=>fit({[k]:v})}/>)}<small>Equipment checks only exclude choices. They cannot confirm medical suitability.</small></>}
 </details>
 {gearIssue(d)&&<div className="info">{d.fit.gear} excluded. {gearIssue(d)}</div>}
 <Field label="Interests · comma-separated hobby names" placeholder="Chess, sketching" value={d.fit.curious} maxLength="200" on={curious=>fit({curious})}/>
 <Field label="Skip these activities" placeholder="Cycling, swimming" value={d.fit.exclude} maxLength="200" on={exclude=>fit({exclude})}/>
 <label className="check"><input type="checkbox" checked={novel} onChange={e=>setNovel(e.target.checked)}/>Only show hobbies I haven’t logged</label>
 <Recommendation j={d} novel={novel} choose={b=>{
 if(d.fit.minutes<10||d.fit.minutes>1440)return error('Check your minutes per session.')
 save({...d,fit:{...d.fit,filled:true}},'Preferences saved',()=>edit(d.hobbies.find(h=>h.id===b.existing)||{name:b.name,category:b.category,rhythm:b.min+' min per session'}))}}/>
 <Rationale/><details><summary>How personal fit works</summary><p>The finder filters all 96 options by your session length, weekly budget of hours, monthly spending, setting, recovery, effort, gear and exclusions. It requires a goal match and a positive priority match. A main goal earns 35 points or a secondary goal 22. Effort earns up to 25, company 10, interest 15 and your rating 15. Unknown ratings start at 5/10. The total is scaled to 30. This is a personal planning tool.</p></details>
 {buttons('Save preferences')}</form>}
 {modal==='Birthday review'&&<form onSubmit={submit(revise)}>
 <div className="eyebrow">Age {age} · {fmt(start)}</div>
 <p>{existing?'Saving updates this birthday’s entry with your current hobbies. Earlier years stay intact.':'Look back, then decide what fits the year ahead. You can revise this entry until your next birthday. Check the dates of any outcomes you carry forward.'}</p>
 {j.reviews.find(r=>r.start<start)&&<div className="info">Last plan · {j.reviews.find(r=>r.start<start).plan||'Open'}</div>}
 <label>What did you look forward to? What felt forced?<textarea maxLength="1500" value={d.reflection} onChange={e=>patch({reflection:e.target.value})}/></label>
 <h3>Choose what to keep</h3>
 {d.hobbies.map(h=><section key={h.id} className="reviewItem"><div className="decision"><div><b>{h.name}</b><small>{reviewAdvice(d,h)}</small></div><select aria-label={'Decision for '+h.name} value={h.status} onChange={e=>patch({hobbies:d.hobbies.map(x=>x.id===h.id?{...x,status:e.target.value}:x)})}>{states.map(s=><option key={s}>{s}</option>)}</select></div><Impact j={d} h={h} update={part=>patch({hobbies:d.hobbies.map(x=>x.id===h.id?{...x,...part}:x)})}/></section>)}
 <p>{d.hobbies.filter(x=>x.status==='Active').length} active · Suggested {phase?.[2]||3}. A pause can be temporary.</p>
 <Mood data={d} update={patch}/>
 <Field label="Weekly hours" value={d.hours} type="number" min="0" max="168" step=".5" required on={v=>patch({hours:+v})}/>
 <details><summary>Update energy and activity preferences</summary><Choices f={d.fit} patch={v=>fit({...v,filled:true})}/></details>
 {d.fit.filled&&<Recommendation j={d} novel/>}
 <Ideas d={d} patch={patch}/>
 <label>What will you make time for this year?<textarea required maxLength="1500" value={d.plan} onChange={e=>patch({plan:e.target.value})}/></label>
 {buttons(existing?'Update review':'Save birthday review')}</form>}
 {modal==='Model briefing'&&<><p>Copy this summary into a model you choose. Nothing is sent automatically. Check personal details in your notes first. Birth date and measurements are omitted from the structured fields.</p>
 <textarea className="brief" readOnly value={brief(j)} onFocus={e=>e.target.select()}/><footer><button className="outline" onClick={()=>download('brief.txt',brief(j),'text/plain')}>Save text</button><button className="solid" onClick={async()=>{try{await navigator.clipboard.writeText(brief(j));close();notify('Brief copied')}catch{error('Select the text above and copy it manually.')}}}><Copy/>Copy brief</button></footer></>}
 {modal==='Data & backups'&&<>
 <p>This journal is encrypted in this browser. Clearing site data, losing your device or forgetting your passphrase can lock you out.</p>
 <p>Save a backup after important edits. To use another device, open Everfield there and import the latest file with its original passphrase. Changes do not sync automatically.</p>
 <div className="menu"><button onClick={backup}><Download/>Save encrypted backup</button>
 <button onClick={()=>picker.current.click()}><Upload/>Import a backup</button></div>
 <p>Older Everfield JSON files are accepted. They may contain unencrypted notes. Calendar events and model briefs you export separately are also readable.</p>
 <input type="file" hidden ref={picker} accept=".json,application/json" onChange={chooseFile}/></>}
 {modal==='Unlock backup'&&<form onSubmit={decryptFile}>
 <label>Backup passphrase<input type="password" autoComplete="off" name="secret" required/></label>
 {buttons('Check backup')}</form>}
 {modal==='Restore backup?'&&<><p>Replace the journal on this device with {imported.hobbies.length} hobbies and {imported.reviews.length} reviews? Your current device passphrase will stay the same.</p><footer><button className="outline" onClick={backup}>Back up first</button><button className="solid" disabled={busy} onClick={()=>save(imported)}>Replace journal</button></footer></>}
 {err&&<div role="alert">{err}{draft&&<button className="outline" onClick={exportDraft}>Download encrypted draft</button>}</div>}
 </Modal>}
 {msg&&<div className="toast" role="status">{msg}</div>}</>
}
function Ideas({d,patch}){return <div className="grid2">{d.ideas.map((v,i)=><Field key={i} label={(i?'Second':'First')+' experiment'} value={v} maxLength="80" placeholder="Open" on={s=>patch({ideas:d.ideas.map((a,k)=>i===k?s:a)})}/>)}</div>}

