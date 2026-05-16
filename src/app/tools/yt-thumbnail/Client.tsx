"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "yt-thumbnail")!;
function extractID(url: string) {
  const match = url.match(/(?:v=|\/shorts\/|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return match?.[1]||null;
}
export default function YTThumbnailPage() {
  const [url, setUrl] = useState(""); const [quality, setQuality] = useState("maxresdefault");
  const id = url ? extractID(url) : null;
  const qualities = [{id:"maxresdefault",label:"Max HD (1280x720)"},{id:"sddefault",label:"SD (640x480)"},{id:"hqdefault",label:"HQ (480x360)"},{id:"mqdefault",label:"MQ (320x180)"}];
  const imgUrl = id ? `https://img.youtube.com/vi/${id}/${quality}.jpg` : "";
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Paste a YouTube video URL into the input field.","Select your desired thumbnail quality.","The thumbnail appears instantly below.","Right-click the image and choose 'Save image as' to download."]}
      about="Every YouTube video has multiple thumbnail sizes publicly accessible. The ToolNest YouTube Thumbnail Downloader extracts the video ID from any YouTube URL and shows the thumbnail in your chosen resolution — no API key needed.">
      <div style={{marginBottom:14}}><label className="label">YouTube Video URL</label><input className="tool-input" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"/></div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:20}}>
        {qualities.map(q=><button key={q.id} onClick={()=>setQuality(q.id)} style={{padding:"6px 12px",borderRadius:20,border:`1.5px solid ${quality===q.id?"#FF5C28":"#E2E2DD"}`,background:quality===q.id?"#FF5C28":"white",color:quality===q.id?"white":"#6B6B78",fontFamily:"Syne, sans-serif",fontWeight:600,fontSize:11,cursor:"pointer"}}>{q.label}</button>)}
      </div>
      {id ? (
        <div style={{textAlign:"center"}}>
          <img src={imgUrl} alt="YouTube Thumbnail" style={{maxWidth:"100%",borderRadius:8,border:"1.5px solid #E2E2DD"}} onError={e=>{(e.target as HTMLImageElement).src=`https://img.youtube.com/vi/${id}/hqdefault.jpg`;}}/>
          <p style={{fontSize:12,color:"#6B6B78",marginTop:8}}>Right-click the image → &quot;Save image as&quot; to download</p>
          <a href={imgUrl} download target="_blank" rel="noreferrer" className="btn-primary" style={{display:"inline-flex",marginTop:8,textDecoration:"none"}}>Open Full Size</a>
        </div>
      ) : url ? <div style={{color:"#E53E3E",fontSize:13}}>Could not extract video ID. Check the URL.</div> : <div style={{textAlign:"center",padding:"40px 20px",color:"#6B6B78",background:"#F5F5F2",borderRadius:8}}>▶️ Paste a YouTube URL to see the thumbnail</div>}
    </ToolLayout>
  );
}
