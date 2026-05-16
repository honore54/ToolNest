"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "loan-calculator")!;

export default function LoanCalculatorPage() {
  const [amount, setAmount] = useState("100000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("60");
  const [tenureType, setTenureType] = useState("months");

  const calc = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100;
    const N = tenureType === "years" ? parseInt(tenure) * 12 : parseInt(tenure);
    if (!P || !R || !N) return null;
    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const total = emi * N;
    const interest = total - P;
    return { emi, total, interest, months: N };
  };

  const result = calc();
  const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Enter the loan amount (principal).",
        "Enter the annual interest rate as a percentage.",
        "Enter the loan tenure in months or years.",
        "Your monthly EMI, total payment, and total interest are calculated instantly.",
      ]}
      about="The ToolNest Loan Calculator computes monthly EMI (Equated Monthly Installment) using the standard amortization formula. Enter your loan amount, interest rate and tenure to see how much you pay per month, total interest paid and the total repayment amount. Useful for home loans, car loans, personal loans."
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="label">Loan Amount</label>
          <input type="number" className="tool-input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 100000" />
        </div>
        <div>
          <label className="label">Annual Interest Rate (%)</label>
          <input type="number" className="tool-input" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="e.g. 8.5" step="0.1" />
        </div>
        <div>
          <label className="label">Tenure ({tenureType})</label>
          <div style={{ display: "flex", gap: 6 }}>
            <input type="number" className="tool-input" value={tenure} onChange={(e) => setTenure(e.target.value)} placeholder="e.g. 60" />
            <select value={tenureType} onChange={(e) => setTenureType(e.target.value)} className="tool-input" style={{ width: "auto", minWidth: 90 }}>
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </div>
        </div>
      </div>

      {result ? (
        <>
          <div style={{ background: "#FF5C28", borderRadius: 12, padding: "20px 24px", textAlign: "center", marginBottom: 20 }}>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.06em" }}>MONTHLY EMI</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 6vw, 3rem)", color: "white", letterSpacing: "-1px" }}>
              ${fmt(result.emi)}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[
              { label: "Principal Amount", value: `$${fmt(parseFloat(amount))}` },
              { label: "Total Interest", value: `$${fmt(result.interest)}`, accent: true },
              { label: "Total Payment", value: `$${fmt(result.total)}` },
            ].map((s) => (
              <div key={s.label} style={{ background: "#F5F5F2", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "clamp(14px,2vw,18px)", color: s.accent ? "#FF5C28" : "#111118" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#6B6B78", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "#F5F5F2", borderRadius: 8, padding: 12, fontSize: 13, color: "#6B6B78" }}>
            📊 Over {result.months} months — you pay <strong style={{ color: "#111118" }}>${fmt(result.total)}</strong> total. Interest is <strong style={{ color: "#FF5C28" }}>${fmt(result.interest)}</strong> ({((result.interest / parseFloat(amount)) * 100).toFixed(1)}% of principal).
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B6B78" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🏦</div>
          <p>Enter loan details above to calculate your EMI</p>
        </div>
      )}
    </ToolLayout>
  );
}
