import React,{useState} from 'react'
import {BookOpen,Users,PenLine,CalendarDays,Check} from 'lucide-react'
import {criteria,weights} from './model.js'
import {rupees,priorities} from './value.js'
import {addDays,elapsed,currentWeek,weekly,asTime,results,emptyWeek,startTrial} from './circle.js'
const date=s=>new Date(s+'T12:00:00').toLocaleDateString('en-GB',{month:'short',day:'numeric'})
const fmt=n=>n===null?'—':String(Math.round(n*100+1e-9)/100)
const steps=[['Read','Choose a short nonfiction passage you already own or can borrow. Mark one claim.'],['Discuss','With one friend, explain the claim in your own words. Ask what they took away.'],['Challenge','What would change your mind? Look for a counterexample together.'],['Apply','Pick one small decision to try differently this week.']]
function First(){
 return <div className="trialSteps"><p>Use a free passage on decision-making. A call works just as well as meeting in person.</p>
 {steps.map(([title,copy],i)=><div key={title}><b>{i<2?10:5} min</b><div><strong>{title}</strong><small>{copy}</small></div></div>)}
 <details><summary>Invitation to share</summary><p>Have 30 minutes this week? Let’s read one short passage together, challenge one idea and try it in real life. No preparation needed.</p></details></div>
}
export function TrialCard({j,day,show}){
 const t=j.circle
 if(!t&&weekly(j).skip)return null
 return <button type="button" className="trialCard" onClick={show}><BookOpen/><span><strong>Reading circle</strong><small>{t?(t.decision!=='Pending'?t.decision:day>=addDays(t.start,90)?'Your review is due':'Week '+(currentWeek(t.start,day)+1)+' of 13')+' · '+t.weeks.filter(Boolean).length+' weeks logged':'One friend · 30 minutes · ₹0 to try'}</small></span><span>{t?'View trial':'See plan'}</span></button>
}
export function Reading({j,day,open,back}){
 const t=j.circle,{blocks,skip,write,walk}=weekly(j)
 const [selected,pick]=useState(null)
 if(skip&&!t)return <section className="panel"><h2>Check your preferences</h2><p>A shared 30-minute reading session doesn’t fit your current time, exclusions or preferences. You can keep your limits and choose another activity.</p><button className="outline" onClick={()=>open('Hobby finder')}>Hobby finder</button> <button className="link" onClick={back}>This year</button></section>
 const due=addDays(t?.start||day,90),dayNo=t?elapsed(t.start,day):0
 const latest=t?currentWeek(t.start,day):0
 const index=Math.min(selected??latest,latest),log=t?.weeks[index],r=t&&results(j)
 const items=[[BookOpen,'Reading & discussion','Use one session for the circle. Read alone for the rest.'],[Users,'Time with friends',walk?'Try a walk together if comfortable, or catch up seated.':'Catch up seated or by phone. Rest when energy is low.'],[PenLine,write?'Reflective journaling':'Open time',write?'Write one idea, one question and one action.':'Leave this space free for rest.']]
 const weeklyTarget=blocks.reduce((a,b)=>a+b,0)*30
 const net=t&&t.returns!=null&&t.spent!=null?t.returns-t.spent:null
 return <section className="circlePage">
 <button className="link" onClick={back}>Back to this year</button>
 <div className="circleIntro"><div className="eyebrow"><BookOpen/>Nonfiction · 90-day experiment</div>
 <h1>Reading circle</h1>
 <p>{t?date(t.start)+' – '+date(addDays(t.start,89))+' · '+(dayNo>=90?'Review due':'Day '+Math.max(dayNo+1,1)+' of 90'):'One passage, one friend and a real decision to make.'}</p>
 <button className="solid" onClick={()=>t?open('Review the trial',t):open('Start reading circle',{start:day})}>{t?(dayNo>=90?'Review results':'Update results'):'Start 90-day trial'}</button>
 <small>{t?'Review on '+date(due)+' '+due.slice(0,4)+' · '+t.decision:'₹0 first session · 30 minutes · Seated'}</small></div>
 {t&&skip&&<p className="info">Your current limits have changed. Keep your observations and adjust or stop the trial.</p>}
 <div className="circleGrid">
 <div>
 {!t?<section className="panel"><h2>Your first meeting</h2><First/></section>:<>
 <section className="panel">
 <div className="aRow"><h2>Weekly log</h2><small>{r.count} / 13 saved</small></div>
 <label>Week<select value={index} onChange={e=>pick(+e.target.value)}>{t.weeks.map((v,i)=><option key={i} value={i} disabled={i>latest}>{i+1} · {date(addDays(t.start,i*7))} – {date(addDays(t.start,Math.min(89,7*i+6)))} {v?' · Logged':''}</option>)}</select></label>
 <p>{log?asTime(log.reading+log.connection+log.notes)+' logged · '+log.talks+' discussions · '+log.recall+' ideas retained · '+log.applied+' applied':'No observations yet for this week.'}</p>
 {log?.note&&<p className="cue">{log.note}</p>}
 <button className="solid" onClick={()=>open('Log this week',{index,...(log||emptyWeek())})}>{log?'Edit week':'Log week'}</button>
 <details className="trialDetail" open={!r.count}><summary>First meeting · 30 min</summary><First/></details></section>
 <section className="panel">
 <div className="aRow"><h2>90-day results</h2><small>{asTime(r.hours)} logged</small></div>
 {[['Discussions',r.count?r.total('talks'):null,10],['Ideas retained',r.count?r.total('recall'):null,20],['Ideas applied',r.count?r.total('applied'):null,5],['Repeat connections',t.contacts,2],['Personal fit',r.fit,7.5]].map(([name,n,goal])=><div key={name} className="trialMeter"><label>{name}<span>{fmt(n)} / {goal}</span></label><progress aria-label={name} value={Math.min(n||0,goal)} max={goal}/></div>)}
 <p>Spent {t.spent===null?'—':rupees(t.spent)} · {t.spent>500?'Over ₹500':'₹500 ceiling'}<br/>Net {net===null?'unknown':rupees(net)}</p>
 <div className="trialGrade"><small>Practical<b>{fmt(r.value)}</b></small><small>Fit<b>{fmt(r.fit)}</b></small><small>Overall / 10<b>{fmt(r.overall)}</b></small></div>
 <small>{r.overall===null?'Log a week, repeat connections and all five fit ratings to score the trial.':'Based on reported weeks only. Missing weeks remain unlogged.'}</small>
 <details className="trialDetail"><summary>How the score works</summary><p>Learning averages progress toward 20 retained ideas and 5 applications. Social life averages progress toward 10 discussions and 2 repeat connections. Each target stops at 100%. The two averages use your current priority weights ({priorities(j)[4]} and {priorities(j)[6]}). At least one must be above zero.</p><p>Overall = 70% practical progress + 30% personal fit. Spending, net cash and time are separate tradeoffs. These targets are planning guides. No health results or income are assumed.</p></details>
 {t.reflection&&<p>{t.reflection}</p>}
 <button className="outline" onClick={()=>open('Review the trial',t)}>Edit results</button></section></>}
 </div><div>
 {!skip&&<section className="panel"><div className="aRow"><h2>Weekly plan</h2><b>{asTime(weeklyTarget)}</b></div>
 <div className="trialStripe" aria-hidden="true">{blocks.map((n,i)=><i key={i} style={{flex:n}}/>)}</div>
 {items.map(([Icon,name,copy],i)=>blocks[i]>0&&<div className="trialItem" key={name}><Icon/><div><b>{name}</b><small>{blocks[i]} × 30 min · {asTime(blocks[i]*30)}</small><p>{copy}</p></div></div>)}
 <small>These are maximums. On a hard week, try one short conversation or rest. Don’t count one session twice.</small>
 <button className="link" onClick={()=>open('Year plan')}>Change weekly hours</button></section>}
 <section className="panel"><h2>Why try it?</h2><p>Talking through an idea tests what you remember and gives you a reason to meet again.</p>
 <p>{asTime(blocks[0]*30)} of reading each week takes time from other skills and rest. If coordination becomes a chore, cut back to one passage every other week.</p>
 <small>Trial data stays inside the encrypted journal and its backups. It is separate from planner check-ins.</small></section>
 </div></div></section>
}
export function TrialForm({modal,j,d,day,patch,save,buttons,submit}){
 const field=(k,title,optional=false,cash=false)=><label key={k}>{title}<input type="number" min="0" max={cash?1e10:10000} step={cash?'.01':1} inputMode={cash?'decimal':'numeric'} required={!optional} placeholder={optional?'Unknown':'0'} value={d[k]??''} onChange={e=>patch({[k]:e.target.value===''?null:+e.target.value})}/></label>
 if(modal==='Start reading circle')return <form onSubmit={submit(()=>save(startTrial(j,d.start),'Reading circle started'))}>
 <p>Invite one person. Use an existing book or free article. This adds Book club as an experiment if it is new. Your other hobbies stay as they are.</p>
 <label>First day<input type="date" required min={addDays(day,-365)} max={day} value={d.start} onChange={e=>patch({start:e.target.value})}/></label>
 {d.start&&<p>Review after 90 days · {date(addDays(d.start,90))} {addDays(d.start,90).slice(0,4)}</p>}
 {buttons('Start trial')}</form>
 if(modal==='Log this week'){
 const {index,...entry}=d
 return <form onSubmit={submit(()=>save({...j,circle:{...j.circle,weeks:j.circle.weeks.map((x,k)=>k===index?entry:x)}},'Week saved'))}>
 <p>Week {index+1} · Enter totals for this week only. Editing replaces the previous totals.</p>
 <div className="grid2">{field('reading','Reading (min)')}{field('connection','Connection (min)')}{field('notes','Reflection (min)')}{field('talks','Discussions')}{field('recall','New ideas retained')}{field('applied','New ideas applied')}</div>
 <small>Count a new idea once when you can explain it without looking. Count its first real use separately.</small>
 <label>One example or tradeoff<textarea maxLength={400} value={d.note} onChange={e=>patch({note:e.target.value})}/></label>
 {buttons('Save week')}</form>
 }
 if(modal==='Review the trial'){
 const r=results({...j,circle:d})
 return <form onSubmit={submit(()=>save({...j,circle:d},'Trial review saved'))}>
 <p>Enter cumulative results since the start. Leave anything unknown blank.</p>
 {field('contacts','Different people you met at least twice',true)}
 <div className="grid2">{field('spent','Total spent (₹)',true,true)}{field('returns','Earned or saved (₹)',true,true)}</div>
 <small>Include only actual income or purchases avoided. Spending guide · ₹500 or less.</small>
 <h3>Personal fit · {fmt(r.fit)} / 10</h3>
 {criteria.map((s,i)=><label className="trialRate" key={s}>{s} · {weights[i]}%<select value={d.ratings[i]??''} onChange={e=>patch({ratings:d.ratings.map((v,k)=>k===i?(e.target.value===''?null:+e.target.value):v)})}><option value="">Unrated</option>{Array.from({length:11},(_,n)=><option key={n}>{n}</option>)}</select></label>)}
 <p>Fit target ≥ 7.5 · Overall {fmt(r.overall)} / 10</p>
 <label>What did this replace? Was it worth it?<textarea maxLength={600} value={d.reflection} onChange={e=>patch({reflection:e.target.value})}/></label>
 <label>My decision<select value={d.decision} onChange={e=>patch({decision:e.target.value})}>{['Pending','Continue','Adjust','Stop'].map(x=><option key={x}>{x}</option>)}</select></label><small>Your decision stays in this review. You control the hobby status separately.</small>
 {buttons('Save results')}</form>
 }
 return null
}
