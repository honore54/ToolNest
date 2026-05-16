"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "password-strength")!;

export default function PasswordStrengthPage() {
  const [password, setPassword] = useState(""); const [show, setShow] = useState(false);

  const checks = [
    { label: "At least 8 characters", ok: password.length >= 8 },
    { label: "At least 12 characters (recommended)", ok: password.length >= 12 },
    { label: "Contains uppercase letters (A-Z)", ok: /[A-Z]/.test(password) },
    { label: "Contains lowercase letters (a-z)", ok: /[a-z]/.test(password) },
    { label: "Contains numbers (0-9)", ok: /[0-9]/.test(password) },
    { label: "Contains symbols (!@#$...)", ok: /[^A-Za-z0-9]/.test(password) },
    { label: "No common patterns (123, abc, password)", ok: !/(?:123|abc|password|qwerty|111|000)/i.test(password) },
  ];

  const score = checks.filter(c=>c.ok).length;
  const pct = Math.round((score/checks.length)*100);
  const levels = [{min:0,label:"Very Weak",color:"#E53E3E"},{min:30,label:"Weak",color:"#DD6B20"},{min:50,label:"Fair",color:"#D69E2E"},{min:70,label:"Good",color:"#38A169"},{min:86,label:"Strong",color:"#2B6CB0"}];
  const level = [...levels].reverse().find(l=>pct>=l.min)||levels[0];

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Type your password into the input field.","See the strength score and which criteria are met.","Green checkmarks show passed criteria, red shows what to improve.","No password data is sent to any server."]}
      about="The ToolNest Password Strength Checker analyzes your password against 7 security criteria and gives a real-time strength score. All analysis happens locally in your browser — your password is never sent anywhere. Use it to test existing passwords or verify new ones before setting them.">
      <div style={{position:"relative",marginBottom:20}}>
        <label className="label">Enter Password</label>
        <input type={show?"text":"password"} className="tool-input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Type your password..." style={{paddingRight:80,fontFamily:"DM Mono, monospace",fontSize:16}}/>
        <button onClick={()=>setShow(!show)} style={{position:"absolute",right:12,bottom:10,background:"none",border:"none",cursor:"pointer",fontSize:12,color:"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:600}}>{show?"Hide":"Show"}</button>
      </div>
      {password && (
        <>
          <div style={{marginBottom:20}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:16,color:level.color}}>{level.label}</span>
              <span style={{fontFamily:"Syne, sans-serif",fontWeight:700,color:level.color}}>{pct}%</span>
            </div>
            <div style={{background:"#E2E2DD",borderRadius:4,height:10,overflow:"hidden"}}>
              <div style={{background:level.color,height:"100%",width:`${pct}%`,borderRadius:4,transition:"width 0.4s"}}/>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {checks.map((c,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",background:c.ok?"#F0FFF4":"#FFF5F5",borderRadius:8,border:`1px solid ${c.ok?"#9AE6B4":"#FEB2B2"}`}}>
                <span style={{fontSize:16}}>{c.ok?"✅":"❌"}</span>
                <span style={{fontSize:13,color:c.ok?"#276749":"#9B2C2C"}}>{c.label}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </ToolLayout>
  );
}
