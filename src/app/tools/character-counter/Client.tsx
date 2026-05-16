"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "character-counter")!;

export default function CharCounterPage() {
  const [text, setText] = useState("");
  const withSpaces = text.length;
  const withoutSpaces = text.replace(/\s/g,"").length;
  const letters = (text.match(/[a-zA-Z]/g)||[]).length;
  const digits = (text.match(/[0-9]/g)||[]).length;
  const spaces = (text.match(/\s/g)||[]).length;

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Type or paste your text into the box below.","All character counts update in real time.","See characters with spaces, without spaces, letters, digits separately.","Useful for Twitter, SMS, or any platform with character limits."]}
      about="The ToolNest Character Counter counts characters in your text instantly — with spaces, without spaces, letters only, and digit count. Ideal for anyone writing tweets, SMS messages, meta descriptions, or ad copy with strict character limits.">
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:16}}>
        {[{l:"With spaces",v:withSpaces},{l:"Without spaces",v:withoutSpaces},{l:"Letters",v:letters},{l:"Digits",v:digits},{l:"Spaces",v:spaces}].map(s=>(
          <div key={s.l} style={{background:"#F5F5F2",borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:22,color:"#FF5C28"}}>{s.v}</div>
            <div style={{fontSize:11,color:"#6B6B78",marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>
      <textarea className="tool-textarea" rows={8} placeholder="Type or paste text here..." value={text} onChange={e=>setText(e.target.value)}/>
      <div style={{display:"flex",gap:8,marginTop:10}}>
        <button className="btn-secondary" onClick={()=>navigator.clipboard.writeText(text)}><Copy size={13}/>Copy</button>
        <button className="btn-secondary" onClick={()=>setText("")}>Clear</button>
      </div>
    </ToolLayout>
  );
}
