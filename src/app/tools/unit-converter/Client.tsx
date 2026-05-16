"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "unit-converter")!;
const categories: Record<string,{units:string[];toBase:Record<string,number>}> = {
  Length: { units:["Meter","Kilometer","Centimeter","Millimeter","Mile","Yard","Foot","Inch"], toBase:{Meter:1,Kilometer:1000,Centimeter:0.01,Millimeter:0.001,Mile:1609.34,Yard:0.9144,Foot:0.3048,Inch:0.0254} },
  Weight: { units:["Kilogram","Gram","Milligram","Pound","Ounce","Ton"], toBase:{Kilogram:1,Gram:0.001,Milligram:0.000001,Pound:0.453592,Ounce:0.0283495,Ton:1000} },
  Temperature: { units:["Celsius","Fahrenheit","Kelvin"], toBase:{} },
  Area: { units:["Square Meter","Square Kilometer","Square Mile","Square Foot","Hectare","Acre"], toBase:{"Square Meter":1,"Square Kilometer":1e6,"Square Mile":2589988,"Square Foot":0.092903,"Hectare":10000,"Acre":4046.86} },
};
export default function UnitConverterPage() {
  const [cat, setCat] = useState("Length"); const [from, setFrom] = useState("Meter"); const [to, setTo] = useState("Foot"); const [val, setVal] = useState("1");
  const convert = () => {
    const v = parseFloat(val); if(isNaN(v)) return "";
    if(cat==="Temperature") {
      if(from==="Celsius"&&to==="Fahrenheit") return (v*9/5+32).toFixed(4);
      if(from==="Celsius"&&to==="Kelvin") return (v+273.15).toFixed(4);
      if(from==="Fahrenheit"&&to==="Celsius") return ((v-32)*5/9).toFixed(4);
      if(from==="Fahrenheit"&&to==="Kelvin") return ((v-32)*5/9+273.15).toFixed(4);
      if(from==="Kelvin"&&to==="Celsius") return (v-273.15).toFixed(4);
      if(from==="Kelvin"&&to==="Fahrenheit") return ((v-273.15)*9/5+32).toFixed(4);
      return v.toFixed(4);
    }
    const bases = categories[cat].toBase;
    const base = v * (bases[from]||1);
    return (base / (bases[to]||1)).toFixed(6).replace(/\.?0+$/,"");
  };
  const result = convert();
  const changeCategory = (c: string) => { setCat(c); setFrom(categories[c].units[0]); setTo(categories[c].units[1]); };
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Select a measurement category (Length, Weight, Temperature, Area).","Choose the unit to convert from and to.","Enter the value to convert.","The result updates instantly."]}
      about="The ToolNest Unit Converter handles Length, Weight, Temperature, and Area conversions between all common units used worldwide. Supports both metric and imperial systems with high precision results.">
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:20}}>
        {Object.keys(categories).map(c=><button key={c} onClick={()=>changeCategory(c)} style={{padding:"6px 14px",borderRadius:20,border:`1.5px solid ${cat===c?"#FF5C28":"#E2E2DD"}`,background:cat===c?"#FF5C28":"white",color:cat===c?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:600,fontSize:12,cursor:"pointer"}}>{c}</button>)}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:10,alignItems:"end",marginBottom:20}}>
        <div><label className="label">From</label><select className="tool-input" value={from} onChange={e=>setFrom(e.target.value)}>{categories[cat].units.map(u=><option key={u}>{u}</option>)}</select></div>
        <button onClick={()=>{const t=from;setFrom(to);setTo(t);}} style={{background:"white",border:"1.5px solid #E2E2DD",borderRadius:8,padding:"10px 12px",cursor:"pointer",color:"#FF5C28",fontWeight:700,fontSize:16}}>⇄</button>
        <div><label className="label">To</label><select className="tool-input" value={to} onChange={e=>setTo(e.target.value)}>{categories[cat].units.map(u=><option key={u}>{u}</option>)}</select></div>
      </div>
      <div style={{marginBottom:20}}><label className="label">Value</label><input type="number" className="tool-input" value={val} onChange={e=>setVal(e.target.value)} style={{fontFamily:"DM Mono, monospace",fontSize:18}}/></div>
      {result&&<div style={{background:"#FF5C28",borderRadius:12,padding:24,textAlign:"center"}}><div style={{fontSize:12,color:"rgba(255,255,255,0.8)",fontFamily:"Syne, sans-serif",fontWeight:600,marginBottom:4}}>{val} {from} =</div><div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"clamp(1.5rem,5vw,2.5rem)",color:"white"}}>{result} {to}</div></div>}
    </ToolLayout>
  );
}
