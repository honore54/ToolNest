"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "gpa-calculator")!;
const gradePoints: Record<string,number> = {"A+":4.0,"A":4.0,"A-":3.7,"B+":3.3,"B":3.0,"B-":2.7,"C+":2.3,"C":2.0,"C-":1.7,"D+":1.3,"D":1.0,"F":0.0};

export default function GPAPage() {
  const [courses, setCourses] = useState([{name:"Course 1",grade:"A",credits:"3"},{name:"Course 2",grade:"B+",credits:"3"},{name:"Course 3",grade:"A-",credits:"4"}]);

  const addCourse = () => setCourses([...courses,{name:`Course ${courses.length+1}`,grade:"A",credits:"3"}]);
  const update = (i:number,field:string,val:string) => { const c=[...courses]; (c[i] as Record<string,string>)[field]=val; setCourses(c); };
  const remove = (i:number) => setCourses(courses.filter((_,idx)=>idx!==i));

  const totalCredits = courses.reduce((s,c)=>s+parseFloat(c.credits||"0"),0);
  const weightedPoints = courses.reduce((s,c)=>s+(gradePoints[c.grade]||0)*parseFloat(c.credits||"0"),0);
  const gpa = totalCredits>0 ? (weightedPoints/totalCredits).toFixed(2) : "0.00";
  const gpaNum = parseFloat(gpa);
  const standing = gpaNum>=3.7?"Summa Cum Laude":gpaNum>=3.5?"Magna Cum Laude":gpaNum>=3.0?"Cum Laude":gpaNum>=2.0?"Good Standing":"Academic Probation Risk";

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Add your courses using the 'Add Course' button.","Select your grade and enter credit hours for each course.","Your cumulative GPA is calculated automatically.","Remove courses with the × button."]}
      about="The ToolNest GPA Calculator computes your Grade Point Average using standard 4.0 scale letter grades weighted by credit hours. Add as many courses as you need and get your cumulative GPA instantly. Supports all common letter grades including plus and minus variants.">
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
        {courses.map((c,i)=>(
          <div key={i} style={{display:"grid",gridTemplateColumns:"1fr auto auto auto",gap:8,alignItems:"center"}}>
            <input className="tool-input" value={c.name} onChange={e=>update(i,"name",e.target.value)} placeholder="Course name"/>
            <select className="tool-input" value={c.grade} onChange={e=>update(i,"grade",e.target.value)} style={{width:80}}>
              {Object.keys(gradePoints).map(g=><option key={g}>{g}</option>)}
            </select>
            <input type="number" className="tool-input" value={c.credits} onChange={e=>update(i,"credits",e.target.value)} placeholder="Cr" style={{width:70}}/>
            <button onClick={()=>remove(i)} style={{background:"none",border:"1.5px solid #E2E2DD",borderRadius:6,padding:"6px 10px",cursor:"pointer",color:"#6B6B78",fontSize:16}}>×</button>
          </div>
        ))}
      </div>
      <button className="btn-secondary" onClick={addCourse} style={{marginBottom:20,width:"100%",justifyContent:"center"}}>+ Add Course</button>
      <div style={{background:"#FF5C28",borderRadius:12,padding:24,textAlign:"center"}}>
        <div style={{fontSize:12,color:"rgba(255,255,255,0.8)",fontFamily:"Syne, sans-serif",fontWeight:600,marginBottom:4}}>CUMULATIVE GPA</div>
        <div style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"3.5rem",color:"white",letterSpacing:"-2px",lineHeight:1}}>{gpa}</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.9)",marginTop:8,fontWeight:500}}>{standing} · {totalCredits} total credits</div>
      </div>
    </ToolLayout>
  );
}
