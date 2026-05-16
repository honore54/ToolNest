"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "jwt-decoder")!;

export default function JWTPage() {
  const [token, setToken] = useState("");

  const decode = (t: string) => {
    try {
      const parts = t.split(".");
      if (parts.length !== 3) return null;
      const dec = (s: string) => JSON.parse(atob(s.replace(/-/g,"+").replace(/_/g,"/")));
      return { header: dec(parts[0]), payload: dec(parts[1]), signature: parts[2] };
    } catch { return null; }
  };

  const result = token ? decode(token) : null;
  const isExpired = result?.payload?.exp ? result.payload.exp * 1000 < Date.now() : false;

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Paste your JWT token into the input box.","The header and payload are decoded and displayed instantly.","Check the expiry date to see if the token is still valid.","Note: this only decodes — it does not verify the signature."]}
      about="JSON Web Tokens (JWT) are used for authentication and information exchange. The ToolNest JWT Decoder splits a JWT into its three parts (header, payload, signature) and decodes the header and payload without requiring the secret key. Useful for debugging authentication flows.">
      <textarea className="tool-textarea" rows={4} value={token} onChange={e=>setToken(e.target.value)} placeholder="Paste your JWT token here... (eyJhbGciOiJIUzI1NiJ9...)" style={{marginBottom:16}}/>
      {result ? (
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {isExpired&&<div style={{background:"#FAECE7",borderRadius:8,padding:10,color:"#712B13",fontSize:13,fontWeight:600}}>⚠️ This token has expired</div>}
          {[{label:"HEADER",data:result.header,color:"#2B6CB0"},{label:"PAYLOAD",data:result.payload,color:"#38A169"}].map(s=>(
            <div key={s.label} style={{borderRadius:8,overflow:"hidden",border:"1.5px solid #E2E2DD"}}>
              <div style={{background:s.color,padding:"8px 14px",fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:12,color:"white",letterSpacing:"0.05em"}}>{s.label}</div>
              <pre style={{margin:0,padding:14,background:"#F5F5F2",fontFamily:"DM Mono, monospace",fontSize:12,overflow:"auto"}}>{JSON.stringify(s.data,null,2)}</pre>
            </div>
          ))}
          <div style={{borderRadius:8,overflow:"hidden",border:"1.5px solid #E2E2DD"}}>
            <div style={{background:"#6B6B78",padding:"8px 14px",fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:12,color:"white",letterSpacing:"0.05em"}}>SIGNATURE (not verified)</div>
            <div style={{padding:14,background:"#F5F5F2",fontFamily:"DM Mono, monospace",fontSize:12,wordBreak:"break-all"}}>{result.signature}</div>
          </div>
        </div>
      ) : token ? (
        <div style={{background:"#FAECE7",borderRadius:8,padding:14,color:"#712B13",fontSize:13}}>❌ Invalid JWT format. A valid JWT has 3 parts separated by dots.</div>
      ) : null}
    </ToolLayout>
  );
}
