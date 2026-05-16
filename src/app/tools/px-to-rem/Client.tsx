"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "px-to-rem")!;
export default function PxToRemPage() {
  const [px, setPx] = useState(""); const [base, setBase] = useState("16"); const [mode, setMode] = useState<"px-rem"|"rem-px">("px-rem");
  const result = px && base ? (mode==="px-rem" ? (parseFloat(px)/parseFloat(base)).toFixed(4)+" rem" : (parseFloat(px)*parseFloat(base)).toFixed(2)+" px") : "";
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Choose PX to REM or REM to PX conversion.","Set the base font size (default 16px).","Enter your value and see the conversion instantly.","Use REM for responsive, accessible web design."]}
      about="REM (root em) is a CSS unit relative to the root element font size. Converting PX to REM helps create scalable, accessible designs that respect user browser font settings. The ToolNest PX to REM Converter makes this instant with any base font size.">
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {(["px-rem","rem-px"] as const).map(m=><button key={m} onClick={()=>setMode(m)} style={{flex:1,padding:10,borderRadius:8,border:`1.5px solid ${mode===m?"#FF5C28":"#E2E2DD"}`,background:mode===m?"#FF5C28":"white",color:mode===m?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:13,cursor:"pointer"}}>{m==="px-rem"?"PX → REM":"REM → PX"}</button>)}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
        <div><label className="label">{mode==="px-rem"?"Pixels (px)":"REM value"}</label><input type="number" className="tool-input" value={px} onChange={e=>setPx(e.target.value)} placeholder="e.g. 16" style={{fontFamily:"DM Mono, monospace"}}/></div>
        <div><label className="label">Base font size (px)</label><input type="number" className="tool-input" value={base} onChange={e=>setBase(e.target.value)} style={{fontFamily:"DM Mono, monospace"}}/></div>
      </div>
      {result&&<div style={{background:"#FF5C28",borderRadius:12,padding:24,textAlign:"center"}}><div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"2rem",color:"white"}}>{result}</div></div>}
    </ToolLayout>
  );
}
