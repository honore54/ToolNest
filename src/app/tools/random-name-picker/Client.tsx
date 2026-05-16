"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "random-name-picker")!;
export default function NamePickerPage() {
  const [names, setNames] = useState(""); const [picked, setPicked] = useState(""); const [history, setHistory] = useState<string[]>([]); const [spinning, setSpinning] = useState(false);
  const pick = () => {
    const list = names.split("\n").map(n=>n.trim()).filter(Boolean);
    if(list.length===0) return;
    setSpinning(true);
    let count=0; const interval=setInterval(()=>{
      setPicked(list[Math.floor(Math.random()*list.length)]);
      count++;
      if(count>15){clearInterval(interval);const winner=list[Math.floor(Math.random()*list.length)];setPicked(winner);setHistory(h=>[winner,...h].slice(0,10));setSpinning(false);}
    },80);
  };
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Enter names one per line in the text box.","Click Pick a Name to randomly select one.","The animation shows randomness before settling on a winner.","See the last 10 picks in the history below."]}
      about="The ToolNest Random Name Picker fairly selects one name from your list at random. Great for teachers picking students, giveaways, team assignments, or any situation where you need a random, fair selection. Each name has an equal probability of being chosen.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div><label className="label">Names (one per line)</label><textarea className="tool-textarea" rows={10} value={names} onChange={e=>setNames(e.target.value)} placeholder={"Alice\nBob\nCharlie\nDiana\nEve"}/><div style={{fontSize:11,color:"#6B6B78",marginTop:4}}>{names.split("\n").filter(n=>n.trim()).length} names</div></div>
        <div>
          <button className="btn-primary" onClick={pick} disabled={spinning} style={{width:"100%",justifyContent:"center",marginBottom:16,padding:14}}>🎯 {spinning?"Picking...":"Pick a Name"}</button>
          {picked&&<div style={{background:spinning?"#F5F5F2":"#FF5C28",borderRadius:12,padding:24,textAlign:"center",marginBottom:16,transition:"background 0.3s"}}>
            <div style={{fontSize:11,color:spinning?"#6B6B78":"rgba(255,255,255,0.8)",fontFamily:"Syne, sans-serif",fontWeight:600,marginBottom:4}}>{spinning?"SPINNING...":"🎉 WINNER!"}</div>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"clamp(1.3rem,4vw,1.8rem)",color:spinning?"#111118":"white"}}>{picked}</div>
          </div>}
          {history.length>0&&<div style={{background:"#F5F5F2",borderRadius:8,padding:14}}>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:12,color:"#6B6B78",marginBottom:8}}>RECENT PICKS</div>
            {history.map((n,i)=><div key={i} style={{fontSize:13,padding:"4px 0",borderBottom:"1px solid #E2E2DD",color:i===0?"#FF5C28":"#6B6B78",fontWeight:i===0?700:400}}>{i===0?"→ ":""}{n}</div>)}
          </div>}
        </div>
      </div>
    </ToolLayout>
  );
}
