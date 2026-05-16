"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy, RefreshCw, Zap } from "lucide-react";

const tool = tools.find((t) => t.slug === "ai-humanizer")!;

export default function AIHumanizerClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tone, setTone] = useState("natural");
  const [error, setError] = useState("");

  const humanize = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const res = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, tone }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); }
      else { setOutput(data.result); }
    } catch {
      setError("Failed to connect. Please try again.");
    }
    setLoading(false);
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tones = [
    { id: "natural", label: "Natural" },
    { id: "casual", label: "Casual" },
    { id: "formal", label: "Formal" },
    { id: "simple", label: "Simple" },
  ];

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Paste your AI-generated text into the left box.",
        "Choose a tone: Natural, Casual, Formal, or Simple.",
        "Click 'Humanize Text' — powered by Groq AI.",
        "Review and copy the humanized result.",
        "Run multiple times for different variations.",
      ]}
      about="The ToolNest AI Text Humanizer uses advanced AI to rewrite AI-generated content so it reads naturally, avoids robotic phrasing, passes AI detection tools, and sounds genuinely human. It restructures sentences, varies vocabulary, adds natural transitions, and adjusts tone to match your needs. Ideal for students, content writers, bloggers, and professionals who use AI writing tools.">

      {/* Tone selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        {tones.map((t) => (
          <button key={t.id} onClick={() => setTone(t.id)}
            style={{ padding: "6px 16px", borderRadius: 20, border: `1.5px solid ${tone === t.id ? "#FF5C28" : "#E2E2DD"}`, background: tone === t.id ? "#FF5C28" : "white", color: tone === t.id ? "white" : "#6B6B78", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="label">AI-Generated Text</div>
          <textarea className="tool-textarea" rows={12} placeholder="Paste AI-generated text here..." value={input} onChange={e => setInput(e.target.value)} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 11, color: "#6B6B78" }}>{input.trim() ? input.trim().split(/\s+/).length : 0} words</span>
            <span style={{ fontSize: 11, color: "#6B6B78" }}>Max ~1000 words</span>
          </div>
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div className="label">Humanized Result</div>
            {output && (
              <button onClick={copy} style={{ background: "none", border: "none", cursor: "pointer", color: "#FF5C28", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                <Copy size={13} />{copied ? "Copied!" : "Copy"}
              </button>
            )}
          </div>
          {loading ? (
            <div style={{ background: "#F5F5F2", borderRadius: 8, minHeight: 260, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, border: "3px solid #E2E2DD", borderTopColor: "#FF5C28", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
              <p style={{ fontSize: 13, color: "#6B6B78" }}>Humanizing your text with AI...</p>
            </div>
          ) : error ? (
            <div style={{ background: "#FAECE7", border: "1.5px solid #F5C6B8", borderRadius: 8, padding: 14, color: "#712B13", fontSize: 13, minHeight: 260, display: "flex", alignItems: "center" }}>
              ⚠️ {error}. Make sure your GROQ_API_KEY is set in your environment variables.
            </div>
          ) : (
            <textarea className="tool-textarea" rows={12} readOnly value={output} placeholder="Humanized text will appear here..." style={{ background: output ? "#F0FFF8" : "#F5F5F2" }} />
          )}
          {output && <div style={{ fontSize: 11, color: "#6B6B78", marginTop: 6 }}>{output.trim().split(/\s+/).length} words</div>}
        </div>
      </div>

      <button className="btn-primary" onClick={humanize} disabled={loading || !input.trim()}
        style={{ marginTop: 14, width: "100%", justifyContent: "center", padding: 14, opacity: loading || !input.trim() ? 0.6 : 1 }}>
        {loading ? <><RefreshCw size={15} style={{ animation: "spin 0.8s linear infinite" }} />Humanizing...</> : <><Zap size={15} />Humanize Text (AI-Powered)</>}
      </button>
    </ToolLayout>
  );
}
