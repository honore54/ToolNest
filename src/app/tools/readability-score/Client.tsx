"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "readability-score")!;
export default function ReadabilityPage() {
  const [text, setText] = useState("");
  const calc = (t: string) => {
    const words = t.trim().split(/\s+/).filter(w=>w.length>0);
    const sentences = t.split(/[.!?]+/).filter(s=>s.trim().length>0);
    const syllables = words.reduce((sum,w)=>{
      const count = w.toLowerCase().replace(/[^a-z]/g,"").replace(/[aeiou]{2,}/g,"a").replace(/e$/,"").match(/[aeiou]/g);
      return sum+(count?count.length:1);
    },0);
    if(!words.length||!sentences.length) return null;
    const asl = words.length/sentences.length;
    const asw = syllables/words.length;
    const flesch = 206.835 - 1.015*asl - 84.6*asw;
    return { flesch:Math.max(0,Math.min(100,flesch)).toFixed(1), words:words.length, sentences:sentences.length, syllables, asl:asl.toFixed(1), asw:asw.toFixed(2) };
  };
  const r = text ? calc(text) : null;
  const getLevel = (f: number) => f>=90?{label:"Very Easy",color:"#276749",grade:"5th grade"}:f>=80?{label:"Easy",color:"#38A169",grade:"6th grade"}:f>=70?{label:"Fairly Easy",color:"#68D391",grade:"7th grade"}:f>=60?{label:"Standard",color:"#D69E2E",grade:"8-9th grade"}:f>=50?{label:"Fairly Difficult",color:"#DD6B20",grade:"High school"}:f>=30?{label:"Difficult",color:"#E53E3E",grade:"College"}:{label:"Very Difficult",color:"#9B2C2C",grade:"Graduate"};
  const level = r ? getLevel(parseFloat(r.flesch)) : null;
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Paste or type your text into the box.","The Flesch Reading Ease score (0-100) is calculated automatically.","Higher score = easier to read. Aim for 60-70 for general audience.","See word count, sentence count, and syllable count."]}
      about="The Flesch Reading Ease score measures how easy text is to read on a scale of 0-100. Scores above 70 are easy for most adults, 60-70 is standard, and below 30 is very difficult. Used by editors, content writers, and educators. Named after Rudolf Flesch who developed the formula.">
      <textarea className="tool-textarea" rows={8} placeholder="Paste your text here to check readability..." value={text} onChange={e=>setText(e.target.value)} style={{marginBottom:16}}/>
      {r&&level&&(
        <>
          <div style={{background:level.color,borderRadius:12,padding:24,textAlign:"center",marginBottom:16}}>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"3rem",color:"white",letterSpacing:"-2px"}}>{r.flesch}</div>
            <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:18,color:"white"}}>{level.label}</div>
            <div style={{fontSize:13,color:"rgba(255,255,255,0.8)"}}>{level.grade} reading level</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10}}>
            {[{l:"Words",v:r.words},{l:"Sentences",v:r.sentences},{l:"Syllables",v:r.syllables},{l:"Avg words/sentence",v:r.asl},{l:"Avg syllables/word",v:r.asw}].map(s=>(
              <div key={s.l} style={{background:"#F5F5F2",borderRadius:8,padding:"10px 12px",textAlign:"center"}}>
                <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:16,color:"#111118"}}>{s.v}</div>
                <div style={{fontSize:11,color:"#6B6B78",marginTop:2}}>{s.l}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </ToolLayout>
  );
}
