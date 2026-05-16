"use client";
import { useState } from "react";
export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({name:"",email:"",subject:"",message:""});
  const handle = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"clamp(1.8rem,5vw,2.5rem)",color:"#111118",marginBottom:8}}>Contact Us</h1>
      <p style={{fontSize:15,color:"#6B6B78",marginBottom:36}}>Have a suggestion for a new tool, found a bug, or want to get in touch? We would love to hear from you.</p>
      {sent ? (
        <div style={{background:"#F0FFF4",border:"1.5px solid #9AE6B4",borderRadius:12,padding:32,textAlign:"center"}}>
          <div style={{fontSize:40,marginBottom:12}}>✅</div>
          <h2 style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:20,color:"#276749",marginBottom:8}}>Message sent!</h2>
          <p style={{fontSize:14,color:"#276749"}}>Thank you for reaching out. We will get back to you as soon as possible.</p>
        </div>
      ) : (
        <form onSubmit={handle} style={{display:"flex",flexDirection:"column",gap:16}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div><label className="label">Name</label><input required className="tool-input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></div>
            <div><label className="label">Email</label><input required type="email" className="tool-input" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="your@email.com"/></div>
          </div>
          <div><label className="label">Subject</label><input required className="tool-input" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="e.g. Tool suggestion, Bug report"/></div>
          <div><label className="label">Message</label><textarea required className="tool-textarea" rows={6} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Describe your question or suggestion..."/></div>
          <button type="submit" className="btn-primary" style={{justifyContent:"center",padding:14}}>Send Message</button>
        </form>
      )}
      <div style={{marginTop:40,background:"#F5F5F2",borderRadius:12,padding:20}}>
        <h3 style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:15,marginBottom:12}}>Other ways to reach us</h3>
        <p style={{fontSize:13,color:"#6B6B78"}}>📧 Email: <a href="mailto:honoremugisha54@gmail.com" style={{color:"#FF5C28",textDecoration:"none"}}>honoremugisha54@gmail.com</a></p>
        <p style={{fontSize:13,color:"#6B6B78",marginTop:6}}>We typically respond within 1-2 business days.</p>
      </div>
    </div>
  );
}
