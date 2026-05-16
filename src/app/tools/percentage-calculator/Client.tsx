"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "percentage-calculator")!;

export default function PercentagePage() {
  const [mode, setMode] = useState(0);
  const [a, setA] = useState(""); const [b, setB] = useState(""); const [c, setC] = useState("");

  const modes = [
    { label: "What is X% of Y?", calc: () => { const r = (parseFloat(a)/100)*parseFloat(b); return isNaN(r)?null:`${a}% of ${b} = ${r.toFixed(2)}`; } },
    { label: "X is what % of Y?", calc: () => { const r = (parseFloat(a)/parseFloat(b))*100; return isNaN(r)?null:`${a} is ${r.toFixed(2)}% of ${b}`; } },
    { label: "% increase/decrease from X to Y", calc: () => { const r = ((parseFloat(b)-parseFloat(a))/parseFloat(a))*100; return isNaN(r)||!isFinite(r)?null:`${r>=0?"Increase":"Decrease"} of ${Math.abs(r).toFixed(2)}%`; } },
    { label: "X% increase/decrease of Y", calc: () => { const r = parseFloat(b)*(1+parseFloat(a)/100); return isNaN(r)?null:`${a}% ${parseFloat(a)>=0?"increase":"decrease"} of ${b} = ${r.toFixed(2)}`; } },
  ];

  const result = modes[mode].calc();

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Select the type of percentage calculation you need.","Enter the numbers in the input fields.","The result is calculated automatically.","Switch between 4 different percentage calculation modes."]}
      about="The ToolNest Percentage Calculator handles 4 types of percentage problems: finding a percentage of a number, determining what percentage one number is of another, calculating percentage increase or decrease, and applying a percentage change to a number.">
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:20}}>
        {modes.map((m,i)=>(
          <button key={i} onClick={()=>{setMode(i);setA("");setB("");}} style={{padding:"6px 12px",borderRadius:20,border:`1.5px solid ${mode===i?"#FF5C28":"#E2E2DD"}`,background:mode===i?"#FF5C28":"white",color:mode===i?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:600,fontSize:11,cursor:"pointer"}}>{m.label}</button>
        ))}
      </div>
      <div style={{display:"flex",gap:12,marginBottom:20,flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:120}}><label className="label">First number (X)</label><input type="number" className="tool-input" value={a} onChange={e=>setA(e.target.value)} placeholder="e.g. 25"/></div>
        <div style={{flex:1,minWidth:120}}><label className="label">Second number (Y)</label><input type="number" className="tool-input" value={b} onChange={e=>setB(e.target.value)} placeholder="e.g. 200"/></div>
      </div>
      {result ? (
        <div style={{background:"#FF5C28",borderRadius:12,padding:24,textAlign:"center"}}>
          <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"clamp(1.2rem,4vw,1.8rem)",color:"white"}}>{result}</div>
        </div>
      ) : <div style={{textAlign:"center",padding:"30px 20px",color:"#6B6B78",background:"#F5F5F2",borderRadius:8}}>Enter numbers above to calculate</div>}
    </ToolLayout>
  );
}
