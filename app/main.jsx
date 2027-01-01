import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {LockKeyhole,BookOpen,Upload,Eye,EyeOff,ChevronDown,Sprout} from 'lucide-react'
import {read,isVault,unlock,create,save} from './vault'
import {initial,schema} from './model'
import Journal from './journal'
import {useInstall,HomeScreen} from './home-screen'

function Landing({enter,installState,offline}){
 const [file,setFile]=useState(null),[show,reveal]=useState(false)
 const [error,warn]=useState(''),[busy,wait]=useState(false)
 const picker=useRef()
 let raw=null,blocked=false
 try{raw=read()}catch{blocked=true}
 const encrypted=isVault(file),setup=!raw&&!encrypted
 const label=raw?'Unlock journal':file?'Restore journal':'Create journal'
 async function submit(e){
  e.preventDefault()
  if(busy)return
  const form=e.target.elements
  const pass=form.passphrase.value
  if(setup){
   if(pass.trim().length<12)return warn('Choose at least 12 characters.')
   if(pass!==form.repeat.value)return warn('Both passphrases must match.')
  }
  wait(true);warn('')
  try{
   if(raw){
    const s=await unlock(JSON.parse(raw),pass)
    enter({...s,raw})
   }else if(encrypted){
    const s=await unlock(file,pass)
    s.raw=null;await save(s,s.journal);enter(s)
   }else enter(await create(pass,file||{...initial(),hours:Number(form.hours.value)}))
  }catch(err){warn(err.message);wait(false)}
 }
 async function pick(e){
  const f=e.target.files[0];e.target.value=''
  if(!f)return
  try{
   if(f.size>12000000)throw Error()
   const obj=JSON.parse(await f.text())
   setFile(isVault(obj)?obj:schema.parse(obj));warn('')
  }catch{warn('Choose a valid Everfield JSON file.')}
 }
 return <main className="entrance"><section className="gate">
 <div className="panorama"><div><Sprout size={34} strokeWidth={1.8}/>Everfield</div><span>Your annual hobby journal</span></div>
 <div className="entry">{location.hash==='#reading-circle'&&<p className="trialBanner">Reading circle · {raw?'Unlock to open your plan.':'Create or import a journal to open the plan.'}</p>}<h2>{raw?'Welcome back':file?'Bring your journal here':'Start your journal'}</h2>
 <p>{raw?'Use your passphrase to unlock this device.':encrypted?'Enter your backup passphrase. It will also unlock this copy.':file?'Choose a passphrase to encrypt your imported entries.':'Your entries stay encrypted in this browser. Keep your passphrase safe. There’s no password reset.'}</p>
 {blocked?<p role="alert">Allow site storage and reopen Everfield.</p>:<form onSubmit={submit} key={label+setup}>
 <label>{encrypted?'Backup passphrase':'Passphrase'}<div className="pass"><input type={show?'text':'password'} name="passphrase" autoComplete={setup?'new-password':'current-password'} required placeholder={setup?'At least 12 characters':'Enter passphrase'} />
 <button type="button" className="icon" aria-label={show?'Hide passphrase':'Show passphrase'} onClick={()=>reveal(!show)}>{show?<EyeOff/>:<Eye/>}</button></div></label>
 {setup&&<label>Confirm passphrase<input name="repeat" type={show?'text':'password'} required autoComplete="new-password"/></label>}
 {setup&&!file&&<label>Hours available per week<input name="hours" type="number" min="0" max="168" step="0.5" placeholder="Your weekly time budget" required/></label>}
 {error&&<p role="alert">{error}</p>}
 <button className="solid" disabled={busy}>{raw?<LockKeyhole/>:<BookOpen/>}{busy?'Opening…':label}</button>
 </form>}
 {!raw&&!blocked&&<><button className="import" disabled={busy} onClick={()=>{if(file){setFile(null);warn('')}else picker.current.click()}}><Upload/>{file?'Cancel import':'Import an Everfield backup'}</button>
 <input type="file" ref={picker} hidden accept=".json,application/json" onChange={pick}/></>}
 <details className="install"><summary>Home screen &amp; offline access <ChevronDown size={17}/></summary>
 <HomeScreen state={installState}/></details>
 <small role="status">{offline}</small>
 </div></section></main>
}

function App(){
 const installState=useInstall(true)
 const [session,setSession]=useState(null)
 const [offline,setOffline]=useState('Preparing offline access…')
 useEffect(()=>{
  if(!('serviceWorker' in navigator)){setOffline('Offline access unavailable in this browser.');return}
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready)
  .then(()=>setOffline('Ready offline on this device')).catch(()=>setOffline('Connect to the internet and reopen to enable offline access.'))
 },[])
 useEffect(()=>{
  if(!session)return
  let timer
  const hide=()=>{clearTimeout(timer);if(document.hidden)timer=setTimeout(()=>setSession(null),300000)}
  const lock=()=>setSession(null)
  document.addEventListener('visibilitychange',hide)
  window.addEventListener('pagehide',lock)
  return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',lock)}
 },[session])
 return session?<Journal session={session} leave={()=>setSession(null)} installState={installState}/>:<Landing enter={setSession} installState={installState} offline={offline}/>
}
createRoot(document.querySelector('#app')).render(<App/>)
