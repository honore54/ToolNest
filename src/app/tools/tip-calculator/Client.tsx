"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "tip-calculator")!;

export default function TipPage() {
  const [bill, setBill] = useState(""); const [tip, setTip] = useState("18"); const [people, setPeople] = useState("1");
  const b=parseFloat(bill)||0; const t=parseFloat(tip)||0; const p=parseInt(people)||1;
  const tipAmt=b*t/100; const total=b+tipAmt; const perPerson=total/p; const tipPer=tipAmt/p;

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Enter the total bill amount.","Select or enter a tip percentage.","Enter the number of people splitting the bill.","See the tip amount and per-person totals instantly."]}
      about="The ToolNest Tip Calculator helps you quickly calculate how much to tip at restaurants, hair salons, taxis, or any service. Split the bill evenly between any number of people and see exactly how much each person owes.">
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
        {[10,15,18,20,25].map(pct=>(
          <button key={pct} onClick={()=>setTip(String(pct))} style={{flex:1,minWidth:50,padding:"8px 4px",borderRadius:8,border:`1.5px solid ${tip===String(pct)?"#FF5C28":"#E2E2DD"}`,background:tip===String(pct)?"#FF5C28":"white",color:tip===String(pct)?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:13,cursor:"pointer"}}>{pct}%</button>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12,marginBottom:20}}>
        <div><label className="label">Bill Amount ($)</label><input type="number" className="tool-input" value={bill} onChange={e=>setBill(e.target.value)} placeholder="0.00"/></div>
        <div><label className="label">Tip %</label><input type="number" className="tool-input" value={tip} onChange={e=>setTip(e.target.value)}/></div>
        <div><label className="label">Split between</label><input type="number" className="tool-input" value={people} onChange={e=>setPeople(e.target.value)} min="1"/></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
        {[{l:"Tip Amount",v:`$${tipAmt.toFixed(2)}`},{l:"Total Bill",v:`$${total.toFixed(2)}`},{l:"Tip per Person",v:`$${tipPer.toFixed(2)}`},{l:"Per Person Total",v:`$${perPerson.toFixed(2)}`,accent:true}].map(s=>(
          <div key={s.l} style={{background:s.accent?"#FF5C28":"#F5F5F2",borderRadius:10,padding:16,textAlign:"center"}}>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:22,color:s.accent?"white":"#111118"}}>{s.v}</div>
            <div style={{fontSize:12,color:s.accent?"rgba(255,255,255,0.8)":"#6B6B78",marginTop:4}}>{s.l}</div>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
}
