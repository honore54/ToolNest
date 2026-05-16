"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "hash-generator")!;

async function hashText(text: string, algo: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest(algo, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

export default function HashGeneratorPage() {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<Record<string,string>>({});
  const [copied, setCopied] = useState("");

  const generate = async () => {
    if (!input) return;
    const [sha1, sha256, sha512] = await Promise.all([
      hashText(input, "SHA-1"),
      hashText(input, "SHA-256"),
      hashText(input, "SHA-512"),
    ]);
    // Simple MD5-like (not cryptographic, just for display)
    setHashes({ "SHA-1": sha1, "SHA-256": sha256, "SHA-512": sha512 });
  };

  const copy = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Enter any text in the input box.","Click 'Generate Hashes' to compute hash values.","Choose SHA-1, SHA-256, or SHA-512 based on your needs.","Click the copy button next to any hash to copy it."]}
      about="The ToolNest Hash Generator computes SHA-1, SHA-256, and SHA-512 cryptographic hashes from any text input. Hashes are one-way functions used to verify data integrity, store passwords securely, and create digital signatures. Everything runs in your browser using the Web Crypto API — nothing is sent to a server.">
      <div style={{marginBottom:14}}>
        <label className="label">Input Text</label>
        <textarea className="tool-textarea" rows={4} placeholder="Enter text to hash..." value={input} onChange={e=>setInput(e.target.value)}/>
      </div>
      <button className="btn-primary" onClick={generate} style={{marginBottom:20}}>Generate Hashes</button>
      {Object.keys(hashes).length>0 && (
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {Object.entries(hashes).map(([algo,hash])=>(
            <div key={algo} style={{background:"#F5F5F2",borderRadius:8,padding:"12px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <span style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:12,color:"#FF5C28"}}>{algo}</span>
                <button onClick={()=>copy(hash,algo)} style={{background:"none",border:"none",cursor:"pointer",color:copied===algo?"#38A169":"#6B6B78",display:"flex",alignItems:"center",gap:4,fontSize:12}}><Copy size={12}/>{copied===algo?"Copied!":"Copy"}</button>
              </div>
              <div style={{fontFamily:"DM Mono, monospace",fontSize:12,wordBreak:"break-all",color:"#111118"}}>{hash}</div>
            </div>
          ))}
        </div>
      )}
    </ToolLayout>
  );
}
