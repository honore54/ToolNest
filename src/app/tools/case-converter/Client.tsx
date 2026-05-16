"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "case-converter")!;

const cases = [
  { id: "upper", label: "UPPERCASE", fn: (s: string) => s.toUpperCase() },
  { id: "lower", label: "lowercase", fn: (s: string) => s.toLowerCase() },
  { id: "title", label: "Title Case", fn: (s: string) => s.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()) },
  { id: "sentence", label: "Sentence case", fn: (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() },
  { id: "camel", label: "camelCase", fn: (s: string) => s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()) },
  { id: "pascal", label: "PascalCase", fn: (s: string) => s.replace(/(^\w|[^a-zA-Z0-9]\w)/g, (m) => m.replace(/[^a-zA-Z0-9]/g, "").toUpperCase()) },
  { id: "snake", label: "snake_case", fn: (s: string) => s.toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "") },
  { id: "kebab", label: "kebab-case", fn: (s: string) => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") },
  { id: "alternate", label: "aLtErNaTe", fn: (s: string) => s.split("").map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join("") },
];

export default function CaseConverterPage() {
  const [text, setText] = useState("");
  const [active, setActive] = useState("upper");

  const result = text ? (cases.find((c) => c.id === active)?.fn(text) ?? text) : "";

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Type or paste your text into the input box.",
        "Click any case type button to instantly convert your text.",
        "Use camelCase or snake_case for programming variables.",
        "Use Title Case for headings, or UPPERCASE for emphasis.",
        "Click the copy button to copy the converted result.",
      ]}
      about="The ToolNest Case Converter transforms any text between 9 different case formats: UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and aLtErNaTe. Useful for developers, writers, and content creators."
    >
      <textarea className="tool-textarea" rows={5} placeholder="Type or paste your text here..." value={text} onChange={(e) => setText(e.target.value)} style={{ marginBottom: 14 }} />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {cases.map((c) => (
          <button key={c.id} onClick={() => setActive(c.id)} style={{ padding: "7px 14px", borderRadius: 20, border: `1.5px solid ${active === c.id ? "#FF5C28" : "#E2E2DD"}`, background: active === c.id ? "#FF5C28" : "white", color: active === c.id ? "white" : "#6B6B78", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 12, cursor: "pointer", transition: "all 0.15s" }}>
            {c.label}
          </button>
        ))}
      </div>

      {result && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div className="label">Result</div>
            <button onClick={() => navigator.clipboard.writeText(result)} style={{ background: "none", border: "none", cursor: "pointer", color: "#FF5C28", display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600 }}><Copy size={13} />Copy</button>
          </div>
          <div className="result-box" style={{ minHeight: 80 }}>{result}</div>
        </div>
      )}
    </ToolLayout>
  );
}
