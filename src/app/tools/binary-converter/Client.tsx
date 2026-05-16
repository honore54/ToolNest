"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "binary-converter")!;

export default function BinaryPage() {
  const [input, setInput] = useState(""); const [from, setFrom] = useState("decimal");

  const convert = (val: string, base: string) => {
    try {
      const bases: Record<string,number> = {decimal:10,binary:2,hexadecimal:16,octal:8};
      const n = parseInt(val, bases[base]);
      if (isNaN(n)) return null;
      return { decimal: n.toString(10), binary: n.toString(2), hexadecimal: n.toString(16).toUpperCase(), octal: n.toString(8) };
    } catch { return null; }
  };

  const result = input ? convert(input, from) : null;

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Select the number system of your input.","Type your number in the input field.","See instant conversions to all other number systems.","Click copy to copy any result."]}
      about="The ToolNest Binary Converter converts numbers between decimal (base 10), binary (base 2), hexadecimal (base 16), and octal (base 8) instantly. Used by programmers, computer science students, and network engineers.">
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
        {["decimal","binary","hexadecimal","octal"].map(b=>(
          <button key={b} onClick={()=>{setFrom(b);setInput("");}} style={{padding:"6px 14px",borderRadius:20,border:`1.5px solid ${from===b?"#FF5C28":"#E2E2DD"}`,background:from===b?"#FF5C28":"white",color:from===b?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:600,fontSize:12,cursor:"pointer",textTransform:"capitalize"}}>{b}</button>
        ))}
      </div>
      <div style={{marginBottom:16}}><label className="label">Enter {from} number</label><input className="tool-input" value={input} onChange={e=>setInput(e.target.value)} placeholder={from==="binary"?"e.g. 1010":from==="hexadecimal"?"e.g. FF":from==="octal"?"e.g. 17":"e.g. 255"} style={{fontFamily:"DM Mono, monospace"}}/></div>
      {result ? (
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {Object.entries(result).map(([base,val])=>(
            <div key={base} style={{display:"flex",alignItems:"center",gap:10,background:base===from?"#FFF0EB":"#F5F5F2",borderRadius:8,padding:"10px 14px",border:`1.5px solid ${base===from?"#FF5C28":"#E2E2DD"}`}}>
              <span style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:11,color:base===from?"#FF5C28":"#6B6B78",textTransform:"uppercase",width:90,flexShrink:0}}>{base}</span>
              <span style={{fontFamily:"DM Mono, monospace",fontSize:14,flex:1,color:"#111118"}}>{val}</span>
              <button onClick={()=>navigator.clipboard.writeText(val)} style={{background:"none",border:"none",cursor:"pointer",color:"#6B6B78"}}><Copy size={14}/></button>
            </div>
          ))}
        </div>
      ) : input ? <div style={{color:"#E53E3E",fontSize:13}}>Invalid {from} number</div> : null}
    </ToolLayout>
  );
}
