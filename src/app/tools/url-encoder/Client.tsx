"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "url-encoder")!;

export default function URLEncoderPage() {
  const [input, setInput] = useState(""); const [mode, setMode] = useState<"encode"|"decode">("encode");
  const [error, setError] = useState("");

  const process = (m: "encode"|"decode", val: string) => {
    setError("");
    try {
      return m==="encode" ? encodeURIComponent(val) : decodeURIComponent(val);
    } catch { setError("Invalid encoded string"); return ""; }
  };

  const output = input ? process(mode, input) : "";

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Choose Encode to convert text to URL-safe format.","Choose Decode to convert a URL-encoded string back to plain text.","Type or paste your input and the result appears instantly.","Copy the result with the copy button."]}
      about="URL encoding (percent-encoding) converts characters that are not allowed in URLs into a safe format using % followed by hex codes. The ToolNest URL Encoder/Decoder instantly encodes or decodes any string — essential for working with query parameters, API URLs, and web forms.">
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {(["encode","decode"] as const).map(m=>(
          <button key={m} onClick={()=>setMode(m)} style={{flex:1,padding:10,borderRadius:8,border:`1.5px solid ${mode===m?"#FF5C28":"#E2E2DD"}`,background:mode===m?"#FF5C28":"white",color:mode===m?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:13,cursor:"pointer"}}>
            {m==="encode"?"Text → URL Encoded":"URL Encoded → Text"}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><div className="label">Input</div><textarea className="tool-textarea" rows={8} value={input} onChange={e=>setInput(e.target.value)} placeholder={mode==="encode"?"Enter text to encode...":"Enter URL-encoded string..."}/></div>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <div className="label">Output</div>
            {output&&<button onClick={()=>navigator.clipboard.writeText(output)} style={{background:"none",border:"none",cursor:"pointer",color:"#FF5C28",fontSize:12,fontFamily:"Syne, sans-serif",fontWeight:600,display:"flex",alignItems:"center",gap:4}}><Copy size={13}/>Copy</button>}
          </div>
          {error?<div style={{background:"#FAECE7",borderRadius:8,padding:14,color:"#712B13",fontSize:13}}>❌ {error}</div>
          :<textarea className="tool-textarea" rows={8} readOnly value={output} placeholder="Result appears here..." style={{background:output?"#F0FFF8":"#F5F5F2"}}/>}
        </div>
      </div>
    </ToolLayout>
  );
}
