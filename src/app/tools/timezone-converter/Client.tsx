"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "timezone-converter")!;
const ZONES = ["UTC","America/New_York","America/Los_Angeles","America/Chicago","America/Denver","Europe/London","Europe/Paris","Europe/Berlin","Africa/Nairobi","Africa/Lagos","Africa/Cairo","Asia/Tokyo","Asia/Shanghai","Asia/Dubai","Asia/Kolkata","Asia/Singapore","Australia/Sydney","Pacific/Auckland"];
export default function TimezoneConverterPage() {
  const [time, setTime] = useState(new Date().toISOString().slice(0,16)); const [from, setFrom] = useState("UTC"); const [zones, setZones] = useState(["America/New_York","Europe/London","Africa/Nairobi","Asia/Tokyo"]);
  const convert = (tz: string) => { try { return new Date(time).toLocaleString("en-US",{timeZone:tz,weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:true}); } catch { return "Invalid"; } };
  const addZone = (z: string) => { if(!zones.includes(z)) setZones([...zones,z]); };
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Select your source date and time.","Choose the timezone of that time.","See the equivalent time in multiple world timezones.","Add more timezones using the selector."]}
      about="The ToolNest Time Zone Converter shows what time it is in multiple cities around the world simultaneously. Enter a date/time and instantly see the equivalent in New York, London, Nairobi, Tokyo and any other timezone you add. Useful for scheduling international meetings.">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
        <div><label className="label">Date & Time</label><input type="datetime-local" className="tool-input" value={time} onChange={e=>setTime(e.target.value)}/></div>
        <div><label className="label">Source Timezone</label><select className="tool-input" value={from} onChange={e=>setFrom(e.target.value)}>{ZONES.map(z=><option key={z}>{z}</option>)}</select></div>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <span style={{fontSize:13,color:"#6B6B78"}}>Add zone:</span>
        <select className="tool-input" style={{width:"auto"}} onChange={e=>{addZone(e.target.value);e.target.value="";}} defaultValue="">
          <option value="" disabled>Select timezone...</option>
          {ZONES.filter(z=>!zones.includes(z)).map(z=><option key={z}>{z}</option>)}
        </select>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {[from,...zones.filter(z=>z!==from)].map((z,i)=>(
          <div key={`${z}-${i}`} style={{display:"flex",alignItems:"center",gap:12,background:z===from?"#FF5C28":"#F5F5F2",borderRadius:8,padding:"12px 16px"}}>
            <div style={{flex:1}}>
              <div style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:12,color:z===from?"rgba(255,255,255,0.8)":"#6B6B78",marginBottom:2}}>{z}{z===from?" (source)":""}</div>
              <div style={{fontFamily:"DM Mono, monospace",fontSize:14,color:z===from?"white":"#111118",fontWeight:500}}>{convert(z)}</div>
            </div>
            {z!==from&&<button onClick={()=>setZones(zones.filter(tz=>tz!==z))} style={{background:"none",border:"none",cursor:"pointer",color:"#6B6B78",fontSize:16}}>×</button>}
          </div>
        ))}
      </div>
    </ToolLayout>
  );
}
