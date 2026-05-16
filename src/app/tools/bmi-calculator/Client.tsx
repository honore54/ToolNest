"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "bmi-calculator")!;

export default function BMIPage() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState("metric");

  const calcBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h) return null;
    let bmi: number;
    if (unit === "metric") {
      bmi = w / Math.pow(h / 100, 2);
    } else {
      bmi = (703 * w) / Math.pow(h, 2);
    }
    return parseFloat(bmi.toFixed(1));
  };

  const bmi = calcBMI();

  const getCategory = (b: number) => {
    if (b < 18.5) return { label: "Underweight", color: "#2B6CB0", bg: "#EBF8FF" };
    if (b < 25) return { label: "Normal weight", color: "#276749", bg: "#F0FFF4" };
    if (b < 30) return { label: "Overweight", color: "#744210", bg: "#FFFAF0" };
    return { label: "Obese", color: "#9B2C2C", bg: "#FFF5F5" };
  };

  const cat = bmi ? getCategory(bmi) : null;

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Select your unit system: Metric (kg/cm) or Imperial (lbs/inches).",
        "Enter your weight and height.",
        "Your BMI is calculated instantly with a health category.",
        "BMI below 18.5 is underweight, 18.5–24.9 is normal, 25–29.9 overweight, 30+ obese.",
      ]}
      about="BMI (Body Mass Index) is a measure of body fat based on weight and height. The ToolNest BMI Calculator supports both metric and imperial units. BMI is used by doctors and health professionals as a screening tool for weight categories that may lead to health problems. Note: BMI is not a diagnostic measure."
    >
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["metric", "imperial"].map((u) => (
          <button key={u} onClick={() => setUnit(u)} style={{ flex: 1, padding: "10px", borderRadius: 8, border: `1.5px solid ${unit === u ? "#FF5C28" : "#E2E2DD"}`, background: unit === u ? "#FF5C28" : "white", color: unit === u ? "white" : "#6B6B78", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.15s", textTransform: "capitalize" }}>
            {u} {u === "metric" ? "(kg/cm)" : "(lbs/in)"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="label">Weight ({unit === "metric" ? "kg" : "lbs"})</label>
          <input type="number" className="tool-input" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder={unit === "metric" ? "e.g. 70" : "e.g. 154"} />
        </div>
        <div>
          <label className="label">Height ({unit === "metric" ? "cm" : "inches"})</label>
          <input type="number" className="tool-input" value={height} onChange={(e) => setHeight(e.target.value)} placeholder={unit === "metric" ? "e.g. 175" : "e.g. 69"} />
        </div>
      </div>

      {bmi && cat ? (
        <div style={{ background: cat.bg, border: `1.5px solid ${cat.color}22`, borderRadius: 12, padding: 24, textAlign: "center" }}>
          <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "3rem", color: cat.color }}>{bmi}</div>
          <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: cat.color, marginBottom: 8 }}>{cat.label}</div>
          <div style={{ fontSize: 13, color: "#6B6B78" }}>
            Healthy range: 18.5 – 24.9
          </div>
          <div style={{ marginTop: 16, background: "#E2E2DD", borderRadius: 4, height: 8, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${Math.min((bmi / 40) * 100, 100)}%`, background: cat.color, borderRadius: 4, transition: "width 0.5s" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#6B6B78", marginTop: 4 }}>
            <span>Underweight &lt;18.5</span><span>Normal 18.5–24.9</span><span>Obese 30+</span>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B6B78" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚖️</div>
          <p>Enter your weight and height to calculate BMI</p>
        </div>
      )}
    </ToolLayout>
  );
}
