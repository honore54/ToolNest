"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";
const tool = tools.find((t) => t.slug === "remove-duplicates")!;
export default function RemoveDuplicatesPage() {
  const [input, setInput] = useState(""); const [caseSensitive, setCaseSensitive] = useState(true); const [sort, setSort] = useState(false); const [copied, setCopied] = useState(false);
  const process = () => {
    const lines = input.split("\n");
    const seen = new Set<string>();
    const unique = lines.filter(l=>{const key=caseSensitive?l:l.toLowerCase();if(seen.has(key))return false;seen.add(key);return true;});
    return sort?[...unique].sort((a,b)=>a.localeCompare(b)):unique;
  };
  const result = input ? process() : [];
  const removed = input.split("\n").length - result.length;
  const output = result.join("\n");
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Paste your list or text with duplicate lines into the box.","Toggle case sensitivity as needed.","Optionally sort the results alphabetically.","Copy the cleaned result."]}
      about="The ToolNest Duplicate Line Remover instantly removes repeated lines from any list, log, or text. Useful for cleaning up CSV data, email lists, keywords, logs, or any line-based content. Supports case-sensitive and case-insensitive matching.">
      <div style={{display:"flex",gap:16,marginBottom:14,flexWrap:"wrap"}}>
        {[{label:"Case sensitive",val:caseSensitive,set:setCaseSensitive},{label:"Sort A-Z",val:sort,set:setSort}].map(o=>(
          <label key={o.label} style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",fontSize:13,fontWeight:500}}>
            <input type="checkbox" checked={o.val} onChange={e=>o.set(e.target.checked)} style={{accentColor:"#FF5C28"}}/>{o.label}
          </label>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Input ({input?input.split("\n").length:0} lines)</label><textarea className="tool-textarea" rows={12} value={input} onChange={e=>setInput(e.target.value)} placeholder={"apple\nbanana\napple\norange\nbanana"}/></div>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <label className="label">{result.length} unique lines{removed>0?` (${removed} removed)`:""}</label>
            {output&&<button onClick={()=>{navigator.clipboard.writeText(output);setCopied(true);setTimeout(()=>setCopied(false),2000);}} style={{background:"none",border:"none",cursor:"pointer",color:"#FF5C28",fontSize:12,fontFamily:"Syne, sans-serif",fontWeight:600,display:"flex",alignItems:"center",gap:4}}><Copy size={13}/>{copied?"Copied!":"Copy"}</button>}
          </div>
          <textarea className="tool-textarea" rows={12} readOnly value={output} placeholder="Result appears here..." style={{background:output?"#F0FFF8":"#F5F5F2"}}/>
        </div>
      </div>
    </ToolLayout>
  );
}
