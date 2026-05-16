"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "text-diff")!;
export default function TextDiffPage() {
  const [a, setA] = useState(""); const [b, setB] = useState("");
  const diff = () => {
    const la = a.split("\n"); const lb = b.split("\n");
    const result: {type:"same"|"add"|"remove";text:string}[] = [];
    const maxLen = Math.max(la.length,lb.length);
    for(let i=0;i<maxLen;i++) {
      if(i>=la.length) result.push({type:"add",text:lb[i]});
      else if(i>=lb.length) result.push({type:"remove",text:la[i]});
      else if(la[i]===lb[i]) result.push({type:"same",text:la[i]});
      else { result.push({type:"remove",text:la[i]}); result.push({type:"add",text:lb[i]}); }
    }
    return result;
  };
  const diffs = (a||b) ? diff() : [];
  const added = diffs.filter(d=>d.type==="add").length;
  const removed = diffs.filter(d=>d.type==="remove").length;
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Paste the original text in the left box.","Paste the modified text in the right box.","Lines added are shown in green, removed in red, unchanged in grey.","Use this to compare documents, code, or any text."]}
      about="The ToolNest Text Diff Checker compares two texts line-by-line and highlights exactly what changed. Green lines were added, red lines were removed, and white lines are unchanged. Ideal for comparing document versions, code changes, or any two pieces of text.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div><label className="label">Original Text</label><textarea className="tool-textarea" rows={8} value={a} onChange={e=>setA(e.target.value)} placeholder="Paste original text..."/></div>
        <div><label className="label">Modified Text</label><textarea className="tool-textarea" rows={8} value={b} onChange={e=>setB(e.target.value)} placeholder="Paste modified text..."/></div>
      </div>
      {diffs.length>0&&(
        <>
          <div style={{display:"flex",gap:12,marginBottom:12}}>
            <span style={{background:"#F0FFF4",color:"#276749",padding:"3px 10px",borderRadius:10,fontSize:12,fontWeight:600}}>+{added} added</span>
            <span style={{background:"#FFF5F5",color:"#9B2C2C",padding:"3px 10px",borderRadius:10,fontSize:12,fontWeight:600}}>-{removed} removed</span>
          </div>
          <div style={{borderRadius:8,overflow:"hidden",border:"1.5px solid #E2E2DD"}}>
            {diffs.map((d,i)=>(
              <div key={i} style={{padding:"6px 14px",background:d.type==="add"?"#F0FFF4":d.type==="remove"?"#FFF5F5":"white",borderBottom:"1px solid #E2E2DD",fontFamily:"DM Mono, monospace",fontSize:12,display:"flex",gap:10}}>
                <span style={{color:d.type==="add"?"#38A169":d.type==="remove"?"#E53E3E":"#E2E2DD",fontWeight:700,width:14,flexShrink:0}}>{d.type==="add"?"+":d.type==="remove"?"-":" "}</span>
                <span style={{color:d.type==="same"?"#6B6B78":"#111118"}}>{d.text||" "}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </ToolLayout>
  );
}
