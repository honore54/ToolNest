"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "hashtag-counter")!;
export default function HashtagCounterPage() {
  const [text, setText] = useState("");
  const hashtags = text.match(/#\w+/g)||[];
  const mentions = text.match(/@\w+/g)||[];
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Paste your social media caption or post in the box.","See your hashtag count, mention count, and character total.","Instagram allows up to 30 hashtags per post.","Twitter/X has a 280 character limit."]}
      about="The ToolNest Hashtag Counter counts hashtags and mentions in your social media posts instantly. Check Instagram hashtag limits (30 max), character counts for Twitter, and identify all hashtags used in your caption.">
      <textarea className="tool-textarea" rows={8} placeholder="Paste your post or caption here... #example @mention" value={text} onChange={e=>setText(e.target.value)} style={{marginBottom:16}}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:16}}>
        {[{l:"Characters",v:text.length,warn:text.length>280},{l:"Words",v:(text.trim()?text.trim().split(/\s+/).length:0)},{l:"Hashtags",v:hashtags.length,warn:hashtags.length>30},{l:"Mentions",v:mentions.length}].map(s=>(
          <div key={s.l} style={{background:s.warn?"#FAECE7":"#F5F5F2",borderRadius:10,padding:"12px 14px",textAlign:"center",border:`1.5px solid ${s.warn?"#F5C6B8":"transparent"}`}}>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:22,color:s.warn?"#E53E3E":"#FF5C28"}}>{s.v}</div>
            <div style={{fontSize:11,color:"#6B6B78",marginTop:2}}>{s.l}{s.warn?" ⚠️":""}</div>
          </div>
        ))}
      </div>
      {hashtags.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:6}}>{hashtags.map((h,i)=><span key={i} style={{background:"#E6F1FB",color:"#0C447C",padding:"3px 10px",borderRadius:12,fontSize:12,fontWeight:500}}>{h}</span>)}</div>}
    </ToolLayout>
  );
}
