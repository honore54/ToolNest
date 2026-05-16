import type { Metadata } from "next";
export const metadata: Metadata = { title: "About ToolNest — Free Online Tools for Everyone", description: "Learn about ToolNest, a free collection of online tools for text, PDF, images, calculations and more. No sign-up required." };
export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"clamp(2rem,5vw,2.8rem)",color:"#111118",marginBottom:8}}>About ToolNest</h1>
      <p style={{fontSize:16,color:"#6B6B78",marginBottom:40}}>Free online tools for everyone, everywhere.</p>
      {[{title:"What is ToolNest?",body:"ToolNest is a free collection of 65+ online utility tools covering text processing, PDF manipulation, image editing, calculators, converters, developer utilities, and more. Every tool is completely free to use — no sign-up, no subscription, no downloads required. Everything works directly in your browser."},
        {title:"Our Mission",body:"We believe useful tools should be accessible to everyone in the world, regardless of where they live or what they can afford. ToolNest is built for students in Nairobi, developers in São Paulo, writers in Manila, and anyone else who needs fast, reliable browser-based utilities."},
        {title:"How it works",body:"Every tool on ToolNest runs entirely in your web browser using JavaScript. This means your data — whether it's a document, password, or text — never leaves your device and is never sent to any server. We built this on privacy and simplicity."},
        {title:"Who built ToolNest?",body:"ToolNest is an independent web project built and maintained by a small team passionate about making the web more useful and accessible. We are constantly adding new tools based on user feedback and real-world search demand."},
      ].map(s=>(
        <div key={s.title} style={{marginBottom:32}}>
          <h2 style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:20,color:"#111118",marginBottom:10}}>{s.title}</h2>
          <p style={{fontSize:15,color:"#444450",lineHeight:1.8}}>{s.body}</p>
        </div>
      ))}
      <div style={{background:"#F5F5F2",borderRadius:12,padding:24,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:16,textAlign:"center"}}>
        {[{v:"65+",l:"Free Tools"},{v:"0",l:"Sign-ups Required"},{v:"100%",l:"Browser-Based"},{v:"∞",l:"Always Free"}].map(s=>(
          <div key={s.l}><div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:28,color:"#FF5C28"}}>{s.v}</div><div style={{fontSize:12,color:"#6B6B78",marginTop:4}}>{s.l}</div></div>
        ))}
      </div>
    </div>
  );
}
