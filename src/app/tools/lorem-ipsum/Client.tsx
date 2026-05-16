"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "lorem-ipsum")!;
const LOREM = "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt".split(" ");

function generateLorem(type: string, count: number): string {
  if (type === "words") {
    const words = [];
    for (let i = 0; i < count; i++) words.push(LOREM[i % LOREM.length]);
    return words.join(" ") + ".";
  }
  if (type === "sentences") {
    const sentences = [];
    for (let i = 0; i < count; i++) {
      const len = 8 + Math.floor(Math.random() * 10);
      const words = [];
      for (let j = 0; j < len; j++) words.push(LOREM[(i * len + j) % LOREM.length]);
      words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
      sentences.push(words.join(" ") + ".");
    }
    return sentences.join(" ");
  }
  // paragraphs
  const paras = [];
  for (let i = 0; i < count; i++) {
    const sentCount = 3 + Math.floor(Math.random() * 4);
    const sents = [];
    for (let j = 0; j < sentCount; j++) {
      const len = 8 + Math.floor(Math.random() * 10);
      const words = [];
      for (let k = 0; k < len; k++) words.push(LOREM[(i * sentCount * 10 + j * 10 + k) % LOREM.length]);
      words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
      sents.push(words.join(" ") + ".");
    }
    paras.push(sents.join(" "));
  }
  return paras.join("\n\n");
}

export default function LoremPage() {
  const [type, setType] = useState("paragraphs"); const [count, setCount] = useState(3);
  const [output, setOutput] = useState(""); const [copied, setCopied] = useState(false);

  const generate = () => { setOutput(generateLorem(type, count)); };
  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Choose what to generate: words, sentences, or paragraphs.","Set the number you need.","Click Generate to create the placeholder text.","Copy the result and paste into your design or project."]}
      about="Lorem Ipsum is placeholder dummy text used by designers and developers since the 1500s. The ToolNest Lorem Ipsum Generator creates random placeholder text in words, sentences, or paragraph format — ideal for mockups, prototypes, and print layouts.">
      <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"end",marginBottom:16}}>
        <div><label className="label">Type</label>
          <select className="tool-input" value={type} onChange={e=>setType(e.target.value)} style={{width:140}}>
            <option value="words">Words</option><option value="sentences">Sentences</option><option value="paragraphs">Paragraphs</option>
          </select>
        </div>
        <div><label className="label">Count</label>
          <input type="number" className="tool-input" value={count} onChange={e=>setCount(parseInt(e.target.value)||1)} min="1" max="50" style={{width:80}}/>
        </div>
        <button className="btn-primary" onClick={generate}>Generate</button>
      </div>
      {output && (
        <>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <div className="label">Result</div>
            <button onClick={copy} style={{background:"none",border:"none",cursor:"pointer",color:"#FF5C28",fontSize:12,fontFamily:"Syne, sans-serif",fontWeight:600,display:"flex",alignItems:"center",gap:4}}><Copy size={13}/>{copied?"Copied!":"Copy"}</button>
          </div>
          <textarea className="tool-textarea" rows={12} readOnly value={output} style={{background:"#F0FFF8"}}/>
        </>
      )}
    </ToolLayout>
  );
}
