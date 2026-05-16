"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "compound-interest")!;

export default function CompoundInterestPage() {
  const [principal, setPrincipal] = useState("10000"); const [rate, setRate] = useState("7"); const [years, setYears] = useState("10"); const [freq, setFreq] = useState("12");
  const P=parseFloat(principal)||0; const r=parseFloat(rate)/100; const n=parseInt(freq); const t=parseInt(years);
  const A = P*Math.pow(1+r/n,n*t);
  const interest = A-P;
  const fmt=(v:number)=>v.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Enter your initial investment (principal).","Set the annual interest rate.","Choose how often interest compounds.","Set the number of years.","See your total amount and interest earned."]}
      about="Compound interest is interest earned on both the principal and accumulated interest. The ToolNest Compound Interest Calculator uses the standard formula A = P(1 + r/n)^(nt) to show exactly how investments grow over time. See why compound interest is called the 8th wonder of the world.">
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:20}}>
        <div><label className="label">Principal ($)</label><input type="number" className="tool-input" value={principal} onChange={e=>setPrincipal(e.target.value)}/></div>
        <div><label className="label">Annual Rate (%)</label><input type="number" className="tool-input" value={rate} onChange={e=>setRate(e.target.value)} step="0.1"/></div>
        <div><label className="label">Years</label><input type="number" className="tool-input" value={years} onChange={e=>setYears(e.target.value)}/></div>
        <div><label className="label">Compound Frequency</label>
          <select className="tool-input" value={freq} onChange={e=>setFreq(e.target.value)}>
            <option value="1">Annually</option><option value="4">Quarterly</option><option value="12">Monthly</option><option value="365">Daily</option>
          </select>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        <div style={{background:"#F5F5F2",borderRadius:10,padding:16,textAlign:"center"}}>
          <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:16,color:"#111118"}}>${fmt(P)}</div>
          <div style={{fontSize:11,color:"#6B6B78",marginTop:4}}>Principal</div>
        </div>
        <div style={{background:"#FFF0EB",borderRadius:10,padding:16,textAlign:"center",border:"1.5px solid #FFD4C2"}}>
          <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:16,color:"#FF5C28"}}>${fmt(interest)}</div>
          <div style={{fontSize:11,color:"#6B6B78",marginTop:4}}>Interest Earned</div>
        </div>
        <div style={{background:"#FF5C28",borderRadius:10,padding:16,textAlign:"center"}}>
          <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:16,color:"white"}}>${fmt(A)}</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.8)",marginTop:4}}>Total Amount</div>
        </div>
      </div>
      <div style={{marginTop:14,background:"#F5F5F2",borderRadius:8,padding:12,fontSize:13,color:"#6B6B78"}}>
        📈 Your ${fmt(P)} grows to <strong style={{color:"#111118"}}>${fmt(A)}</strong> in {t} years — a <strong style={{color:"#FF5C28"}}>{((A/P-1)*100).toFixed(1)}% total return</strong>.
      </div>
    </ToolLayout>
  );
}
