"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "regex-tester")!;

export default function RegexPage() {
  const [pattern, setPattern] = useState(""); const [flags, setFlags] = useState("g"); const [text, setText] = useState("");
  const [error, setError] = useState("");

  let matches: RegExpExecArray[] = [];
  let highlighted = text;
  try {
    if (pattern) {
      const re = new RegExp(pattern, flags);
      setError("");
      let m; const arr: RegExpExecArray[] = [];
      if (flags.includes("g")) { while ((m=re.exec(text))!==null) { arr.push(m); if(m.index===re.lastIndex) re.lastIndex++; } }
      else { m=re.exec(text); if(m) arr.push(m); }
      matches = arr;
    }
  } catch(e: unknown) { if (e instanceof Error) setError(e.message); }

  const flagOpts = [{f:"g",l:"Global"},{f:"i",l:"Case insensitive"},{f:"m",l:"Multiline"},{f:"s",l:"Dot all"}];

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Enter your regular expression in the pattern box.","Toggle flags: g (global), i (case insensitive), m (multiline).","Paste the text to test against in the text area.","See all matches highlighted with count below."]}
      about="The ToolNest Regex Tester lets you write and test regular expressions against any text in real time. See match count, individual match details and groups. Supports all standard JavaScript regex flags. Useful for developers, data analysts, and anyone working with text patterns.">
      <div style={{marginBottom:12}}>
        <label className="label">Regular Expression Pattern</label>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontFamily:"DM Mono, monospace",color:"#6B6B78",fontSize:18}}>/</span>
          <input className="tool-input" value={pattern} onChange={e=>setPattern(e.target.value)} placeholder="e.g. \b\w+@\w+\.\w+\b" style={{fontFamily:"DM Mono, monospace",flex:1}}/>
          <span style={{fontFamily:"DM Mono, monospace",color:"#6B6B78",fontSize:18}}>/</span>
          <input className="tool-input" value={flags} onChange={e=>setFlags(e.target.value)} style={{width:60,fontFamily:"DM Mono, monospace"}}/>
        </div>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
        {flagOpts.map(f=>(
          <label key={f.f} style={{display:"flex",alignItems:"center",gap:5,fontSize:12,cursor:"pointer",background:flags.includes(f.f)?"#FFF0EB":"#F5F5F2",border:`1px solid ${flags.includes(f.f)?"#FF5C28":"#E2E2DD"}`,borderRadius:6,padding:"4px 10px"}}>
            <input type="checkbox" checked={flags.includes(f.f)} onChange={e=>{if(e.target.checked)setFlags(flags+f.f);else setFlags(flags.replace(f.f,""));}} style={{accentColor:"#FF5C28"}}/><code>{f.f}</code> {f.l}
          </label>
        ))}
      </div>
      {error&&<div style={{background:"#FAECE7",borderRadius:8,padding:10,color:"#712B13",fontSize:13,marginBottom:12}}>❌ {error}</div>}
      <div style={{marginBottom:12}}>
        <label className="label">Test Text</label>
        <textarea className="tool-textarea" rows={8} value={text} onChange={e=>setText(e.target.value)} placeholder="Paste your test text here..."/>
      </div>
      <div style={{background:"#F5F5F2",borderRadius:8,padding:14}}>
        <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:13,marginBottom:8}}>
          {matches.length>0?<span style={{color:"#38A169"}}>✅ {matches.length} match{matches.length!==1?"es":""} found</span>:<span style={{color:pattern?"#E53E3E":"#6B6B78"}}>{pattern?"No matches":"Enter a pattern to test"}</span>}
        </div>
        {matches.slice(0,10).map((m,i)=>(
          <div key={i} style={{fontFamily:"DM Mono, monospace",fontSize:12,padding:"4px 8px",background:"white",borderRadius:4,marginBottom:4,display:"flex",gap:12}}>
            <span style={{color:"#6B6B78"}}>#{i+1} at [{m.index}]</span>
            <span style={{color:"#FF5C28",fontWeight:600}}>&quot;{m[0]}&quot;</span>
            {m.slice(1).map((g,gi)=><span key={gi} style={{color:"#2B6CB0"}}>group {gi+1}: &quot;{g}&quot;</span>)}
          </div>
        ))}
        {matches.length>10&&<div style={{fontSize:11,color:"#6B6B78"}}>...and {matches.length-10} more matches</div>}
      </div>
    </ToolLayout>
  );
}
