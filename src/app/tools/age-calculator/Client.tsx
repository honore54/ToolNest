"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "age-calculator")!;

export default function AgeCalculatorPage() {
  const [dob, setDob] = useState("");
  const [toDate, setToDate] = useState(new Date().toISOString().split("T")[0]);

  const calculate = () => {
    if (!dob) return null;
    const birth = new Date(dob);
    const to = new Date(toDate);
    if (birth > to) return null;

    let years = to.getFullYear() - birth.getFullYear();
    let months = to.getMonth() - birth.getMonth();
    let days = to.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(to.getFullYear(), to.getMonth(), 0);
      days += lastMonth.getDate();
    }
    if (months < 0) { years--; months += 12; }

    const totalDays = Math.floor((to.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    return { years, months, days, totalDays, totalWeeks, totalMonths };
  };

  const result = calculate();

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Enter your date of birth using the date picker.",
        "Optionally change the 'Age at date' field to calculate age at a specific date.",
        "Your exact age in years, months, and days is calculated instantly.",
        "Scroll down to see your age in total days, weeks, and months.",
      ]}
      about="The ToolNest Age Calculator calculates your exact age from date of birth in years, months, and days. It also shows total days lived, weeks lived, and total months — useful for curiosity, legal purposes, or medical forms. Supports any date from the past or future."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="label">Date of Birth</label>
          <input type="date" className="tool-input" value={dob} onChange={(e) => setDob(e.target.value)} max={toDate} />
        </div>
        <div>
          <label className="label">Age at Date</label>
          <input type="date" className="tool-input" value={toDate} onChange={(e) => setToDate(e.target.value)} />
        </div>
      </div>

      {result ? (
        <div>
          <div style={{ background: "#FF5C28", borderRadius: 12, padding: 24, textAlign: "center", marginBottom: 20 }}>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 6 }}>YOUR AGE IS</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 5vw, 2.5rem)", color: "white", letterSpacing: "-1px" }}>
              {result.years} years, {result.months} months, {result.days} days
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Total Days", value: result.totalDays.toLocaleString() },
              { label: "Total Weeks", value: result.totalWeeks.toLocaleString() },
              { label: "Total Months", value: result.totalMonths.toLocaleString() },
            ].map((s) => (
              <div key={s.label} style={{ background: "#F5F5F2", borderRadius: 10, padding: "14px", textAlign: "center" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: "#111118" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#6B6B78", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B6B78" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🎂</div>
          <p>Enter your date of birth to calculate your age</p>
        </div>
      )}
    </ToolLayout>
  );
}
