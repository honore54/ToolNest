"use client";
import { useState, useEffect, useRef } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "qr-code-generator")!;
export default function QRPage() {
  const [text, setText] = useState("https://toolnest.app"); const [size, setSize] = useState("200"); const [generated, setGenerated] = useState(false);
  const imgSrc = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(text)}&size=${size}x${size}&margin=10`;
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Enter any URL, text, email, or phone number.","Choose the QR code size.","Click Generate to create your QR code.","Right-click the QR code and save it, or click Download."]}
      about="The ToolNest QR Code Generator creates free QR codes for any URL, text, phone number, or email address. QR codes can be scanned by any smartphone camera and are used for marketing materials, business cards, menus, and product packaging.">
      <div style={{marginBottom:14}}><label className="label">Content (URL, text, email, phone...)</label><input className="tool-input" value={text} onChange={e=>{setText(e.target.value);setGenerated(false);}} placeholder="https://example.com"/></div>
      <div style={{display:"flex",gap:10,alignItems:"end",marginBottom:20,flexWrap:"wrap"}}>
        <div><label className="label">Size</label>
          <select className="tool-input" value={size} onChange={e=>setSize(e.target.value)} style={{width:120}}>
            {["150","200","250","300","400"].map(s=><option key={s} value={s}>{s}×{s}px</option>)}
          </select>
        </div>
        <button className="btn-primary" onClick={()=>setGenerated(true)}>Generate QR Code</button>
      </div>
      {(generated||text==="https://toolnest.app")&&text&&(
        <div style={{textAlign:"center"}}>
          <img src={imgSrc} alt="QR Code" style={{borderRadius:8,border:"1.5px solid #E2E2DD"}} width={parseInt(size)} height={parseInt(size)}/>
          <div style={{marginTop:12}}><a href={imgSrc} download="qrcode.png" target="_blank" rel="noreferrer" className="btn-primary" style={{display:"inline-flex",textDecoration:"none"}}>⬇ Download PNG</a></div>
          <p style={{fontSize:12,color:"#6B6B78",marginTop:8}}>Right-click → Save image as to download</p>
        </div>
      )}
    </ToolLayout>
  );
}
