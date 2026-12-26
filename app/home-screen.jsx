'use client'
import React,{useEffect,useState} from 'react'
import {Download,CheckCircle2,ShieldCheck} from 'lucide-react'

export function useInstall(enabled){
 const [prompt,offer]=useState(null)
 const [standalone,opened]=useState(false)
 const [installed,complete]=useState(false)
 const [fallback,manual]=useState(false)
 useEffect(()=>{
  if(!enabled)return
  const mode=window.matchMedia('(display-mode: standalone)')
  const update=()=>opened(mode.matches||!!navigator.standalone)
  const ready=e=>{e.preventDefault();offer(e);manual(false)}
  const done=()=>{complete(true);offer(null)}
  update()
  mode.addEventListener?.('change',update)
  window.addEventListener('beforeinstallprompt',ready)
  window.addEventListener('appinstalled',done)
  return ()=>{
   mode.removeEventListener?.('change',update)
   window.removeEventListener('beforeinstallprompt',ready)
   window.removeEventListener('appinstalled',done)
  }
 },[enabled])
 async function install(){
  if(!prompt)return
  offer(null)
  try{await prompt.prompt()}catch{manual(true)}
 }
 return {install,available:!!prompt,standalone,installed,fallback}
}

export function HomeScreen({state}){
 const {install,available,standalone,installed,fallback}=state
 return <>
  {standalone||installed?<p role="status"><CheckCircle2 size={18}/> {standalone?'Everfield is open as an app.':'Everfield is installed. Look for the green sprout on your home screen.'}</p>:<>
   <h3>Add Everfield to your home screen</h3>
   {available&&<button className="solid" onClick={install}><Download/>Install Everfield</button>}
   {fallback&&<p role="status">Use your browser menu to finish.</p>}
   <p><b>Android</b> · Open your journal in Chrome. Tap ⋮ and choose <b>Install and create shortcut</b> or <b>Add to Home screen</b>. Select <b>Install</b> or <b>Create shortcut</b>, then confirm.</p>
   <p><b>iPhone</b> · Open in Safari. Tap Share, then Add to Home Screen.</p>
  </>}
  <p>Wait for the offline download to finish. Your journal stays in this browser. Save an encrypted backup before switching devices or clearing storage.</p>
 </>
}
