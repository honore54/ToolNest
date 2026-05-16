"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";
const tool = tools.find((t) => t.slug === "html-entity-encoder")!;
export default function HTMLEntityPage() {
  const [input, setInput] = useState(""); const [mode, setMode] = useState<"encode"|"decode">("encode");
  const process = (text: string, m: "encode"|"decode") => {
    if(m==="encode") return text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
    const d=document.createElement("div"); d.innerHTML=text; return d.textContent||"";
  };
  const output = input ? process(input, mode) : "";
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Choose Encode to convert HTML special characters to entities.","Choose Decode to convert HTML entities back to characters.","Paste your input and the result appears instantly.","Useful when embedding HTML in JSON or displaying code."]}
      about="HTML entity encoding replaces special characters like &lt; &gt; &amp; with their safe HTML entity equivalents, preventing XSS injection and display issues. The ToolNest HTML Entity Encoder handles all standard HTML entities.">
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {(["encode","decode"] as const).map(m=><button key={m} onClick={()=>setMode(m)} style={{flex:1,padding:10,borderRadius:8,border:`1.5px solid ${mode===m?"#FF5C28":"#E2E2DD"}`,background:mode===m?"#FF5C28":"white",color:mode===m?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:13,cursor:"pointer"}}>{m==="encode"?"Encode (→ &amp;lt;)":"Decode (&amp;lt; → <)"}</button>)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><div className="label">Input</div><textarea className="tool-textarea" rows={10} value={input} onChange={e=>setInput(e.target.value)} placeholder={mode==="encode"?"<h1>Hello \"World\"</h1>":"&lt;h1&gt;Hello&lt;/h1&gt;"}/></div>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <div className="label">Output</div>
            {output&&<button onClick={()=>navigator.clipboard.writeText(output)} style={{background:"none",border:"none",cursor:"pointer",color:"#FF5C28",fontSize:12,fontFamily:"Syne, sans-serif",fontWeight:600,display:"flex",alignItems:"center",gap:4}}><Copy size={13}/>Copy</button>}
          </div>
          <textarea className="tool-textarea" rows={10} readOnly value={output} style={{background:output?"#F0FFF8":"#F5F5F2"}}/>
        </div>
      </div>
    </ToolLayout>
  );
}
