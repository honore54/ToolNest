"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "countdown-timer")!;

export default function CountdownPage() {
  const [h, setH] = useState("0"); const [m, setM] = useState("25"); const [s, setS] = useState("0");
  const [total, setTotal] = useState(0); const [left, setLeft] = useState(0); const [running, setRunning] = useState(false); const [done, setDone] = useState(false);
  const ref = useRef<ReturnType<typeof setInterval>|null>(null);

  const stop = useCallback(() => { if (ref.current) clearInterval(ref.current); setRunning(false); }, []);

  const start = () => {
    const t = parseInt(h||"0")*3600+parseInt(m||"0")*60+parseInt(s||"0");
    if (t <= 0) return;
    const startLeft = left > 0 ? left : t;
    setTotal(t); setLeft(startLeft); setDone(false); setRunning(true);
    ref.current = setInterval(() => {
      setLeft(prev => { if (prev<=1) { stop(); setDone(true); return 0; } return prev-1; });
    }, 1000);
  };

  const reset = () => { stop(); setLeft(0); setDone(false); };
  useEffect(() => () => { if (ref.current) clearInterval(ref.current); }, []);

  const display = left > 0 ? left : (parseInt(h||"0")*3600+parseInt(m||"0")*60+parseInt(s||"0"));
  const hh = String(Math.floor(display/3600)).padStart(2,"0");
  const mm = String(Math.floor((display%3600)/60)).padStart(2,"0");
  const ss = String(display%60).padStart(2,"0");
  const pct = total > 0 ? ((total-left)/total)*100 : 0;

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Set hours, minutes, and seconds.","Click Start to begin counting down.","Click Pause to pause and Resume to continue.","The timer alerts you when it reaches zero."]}
      about="A free online countdown timer you can set to any duration. Great for cooking, workouts, meetings, presentations, studying, or any timed activity. No downloads required — works entirely in your browser.">
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:20}}>
        {[{l:"Hours",v:h,s:setH},{l:"Minutes",v:m,s:setM},{l:"Seconds",v:s,s:setS}].map(f=>(
          <div key={f.l}><label className="label">{f.l}</label>
            <input type="number" className="tool-input" value={f.v} onChange={e=>f.s(e.target.value)} min="0" style={{textAlign:"center",fontFamily:"DM Mono, monospace",fontSize:20}}/>
          </div>
        ))}
      </div>
      <div style={{textAlign:"center",marginBottom:20}}>
        <div style={{fontFamily:"DM Mono, monospace",fontWeight:500,fontSize:"clamp(2.5rem,10vw,4.5rem)",color:done?"#38A169":"#111118",letterSpacing:"-2px"}}>{hh}:{mm}:{ss}</div>
        {total>0&&<div style={{background:"#E2E2DD",borderRadius:4,height:6,marginTop:10}}><div style={{background:"#FF5C28",borderRadius:4,height:"100%",width:`${pct}%`,transition:"width 0.5s"}}/></div>}
        {done&&<div style={{color:"#38A169",fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:16,marginTop:8}}>⏰ Time&apos;s up!</div>}
      </div>
      <div style={{display:"flex",gap:10,justifyContent:"center"}}>
        {!running?<button className="btn-primary" onClick={start} style={{minWidth:100,justifyContent:"center"}}>▶ {left>0?"Resume":"Start"}</button>
         :<button className="btn-secondary" onClick={stop} style={{minWidth:100,justifyContent:"center"}}>⏸ Pause</button>}
        <button className="btn-secondary" onClick={reset}>↺ Reset</button>
      </div>
    </ToolLayout>
  );
}
