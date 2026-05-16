"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "twitter-counter")!;
export default function TwitterCounterPage() {
  const [text, setText] = useState("");
  const limit = 280; const left = limit - text.length; const pct = (text.length/limit)*100;
  const color = pct<70?"#38A169":pct<90?"#D69E2E":"#E53E3E";
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Type or paste your tweet in the box.","Watch the character counter update in real time.","Green means you have space, yellow means limited, red means over limit.","Tweets over 280 characters cannot be posted."]}
      about="Twitter/X limits tweets to 280 characters. The ToolNest Twitter Character Counter shows exactly how many characters you have left with a real-time colour indicator. URLs count as 23 characters regardless of length on Twitter.">
      <div style={{position:"relative",marginBottom:16}}>
        <textarea className="tool-textarea" rows={6} placeholder="Write your tweet here..." value={text} onChange={e=>setText(e.target.value)} maxLength={500}/>
        <div style={{position:"absolute",bottom:12,right:12,fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:18,color}}>{left}</div>
      </div>
      <div style={{background:"#E2E2DD",borderRadius:4,height:8,marginBottom:12,overflow:"hidden"}}>
        <div style={{background:color,height:"100%",width:`${Math.min(pct,100)}%`,borderRadius:4,transition:"all 0.2s"}}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
        {[{l:"Characters used",v:text.length},{l:"Characters left",v:left},{l:"Limit",v:limit}].map(s=>(
          <div key={s.l} style={{background:"#F5F5F2",borderRadius:8,padding:"10px 14px",textAlign:"center"}}>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:20,color:s.l==="Characters left"?color:"#111118"}}>{s.v}</div>
            <div style={{fontSize:11,color:"#6B6B78",marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>
      {text.length>limit&&<div style={{marginTop:12,background:"#FAECE7",borderRadius:8,padding:10,color:"#712B13",fontSize:13}}>⚠️ Tweet is {text.length-limit} characters over the limit.</div>}
    </ToolLayout>
  );
}
