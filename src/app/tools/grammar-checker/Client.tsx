"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "grammar-checker")!;

interface Match {
  message: string;
  offset: number;
  length: number;
  replacements: { value: string }[];
  rule: { category: { name: string } };
  context: { text: string; offset: number; length: number };
}

const categoryColor: Record<string, { bg: string; text: string; border: string }> = {
  "TYPOS":        { bg: "#FFF5F5", text: "#9B2C2C", border: "#FEB2B2" },
  "GRAMMAR":      { bg: "#FFFAF0", text: "#744210", border: "#F6E05E" },
  "PUNCTUATION":  { bg: "#EBF8FF", text: "#2C5282", border: "#90CDF4" },
  "STYLE":        { bg: "#F0FFF4", text: "#276749", border: "#9AE6B4" },
  "DEFAULT":      { bg: "#F5F5F2", text: "#444450", border: "#E2E2DD" },
};

export default function GrammarCheckerClient() {
  const [text, setText] = useState("");
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [corrected, setCorrected] = useState("");

  const check = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setChecked(false);
    try {
      const res = await fetch("/api/grammar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setMatches(data.matches || []);
      // Auto-apply first replacement suggestion
      let fixed = text;
      let offset = 0;
      for (const m of (data.matches || [])) {
        if (m.replacements?.[0]?.value) {
          const before = fixed.slice(0, m.offset + offset);
          const after = fixed.slice(m.offset + offset + m.length);
          const rep = m.replacements[0].value;
          fixed = before + rep + after;
          offset += rep.length - m.length;
        }
      }
      setCorrected(fixed);
    } catch { setMatches([]); }
    setChecked(true);
    setLoading(false);
  };

  const getColor = (m: Match) => {
    const cat = m.rule?.category?.name?.toUpperCase() || "DEFAULT";
    return categoryColor[cat] || categoryColor["DEFAULT"];
  };

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Type or paste your text into the editor.",
        "Click 'Check Grammar' — powered by LanguageTool.",
        "See all grammar, spelling, and style issues listed below.",
        "Each issue shows the error, explanation, and suggested fix.",
        "Copy the auto-corrected version with one click.",
      ]}
      about="The ToolNest Grammar Checker uses the LanguageTool API — one of the most powerful open-source grammar engines — to check text for grammar errors, spelling mistakes, punctuation issues, and style improvements across English and 20+ other languages. Ideal for students, professionals, non-native speakers, and content creators.">
      
      <div style={{ marginBottom: 12 }}>
        <div className="label">Your Text</div>
        <textarea className="tool-textarea" rows={8} value={text} onChange={e => { setText(e.target.value); setChecked(false); }} placeholder="Paste your email, essay, or any text here to check for grammar errors..." />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 11, color: "#6B6B78" }}>
          <span>{text.trim() ? text.trim().split(/\s+/).length : 0} words · {text.length} characters</span>
          <span>Free up to ~10,000 characters</span>
        </div>
      </div>

      <button className="btn-primary" onClick={check} disabled={loading || !text.trim()}
        style={{ marginBottom: 20, opacity: loading || !text.trim() ? 0.6 : 1 }}>
        {loading ? "Checking..." : "✓ Check Grammar (Powered by LanguageTool)"}
      </button>

      {checked && (
        <>
          {/* Summary */}
          <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
            <div style={{ background: matches.length === 0 ? "#F0FFF4" : "#FAECE7", border: `1.5px solid ${matches.length === 0 ? "#9AE6B4" : "#F5C6B8"}`, borderRadius: 8, padding: "8px 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 16 }}>{matches.length === 0 ? "✅" : "⚠️"}</span>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: matches.length === 0 ? "#276749" : "#712B13" }}>
                {matches.length === 0 ? "No issues found!" : `${matches.length} issue${matches.length !== 1 ? "s" : ""} found`}
              </span>
            </div>
            {corrected && corrected !== text && (
              <button onClick={() => navigator.clipboard.writeText(corrected)}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "#111118", color: "white", border: "none", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13 }}>
                <Copy size={14} /> Copy Corrected Text
              </button>
            )}
          </div>

          {/* Issues list */}
          {matches.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {matches.map((m, i) => {
                const col = getColor(m);
                return (
                  <div key={i} style={{ background: col.bg, border: `1.5px solid ${col.border}`, borderRadius: 8, padding: "12px 14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 4 }}>
                      <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12, color: col.text, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                        {m.rule?.category?.name || "Issue"}
                      </span>
                      {m.replacements?.[0]?.value && (
                        <span style={{ fontSize: 12, background: "white", border: `1px solid ${col.border}`, borderRadius: 4, padding: "1px 8px", color: col.text }}>
                          Suggestion: <strong>{m.replacements[0].value}</strong>
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: 13, color: "#111118", margin: "0 0 6px" }}>{m.message}</p>
                    <div style={{ fontFamily: "DM Mono, monospace", fontSize: 12, background: "white", borderRadius: 4, padding: "4px 8px", color: "#6B6B78" }}>
                      ...{m.context.text}...
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </ToolLayout>
  );
}
