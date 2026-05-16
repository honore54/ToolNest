"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy, Check } from "lucide-react";

const tool = tools.find((t) => t.slug === "json-formatter")!;

export default function JSONFormatterPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [indent, setIndent] = useState(2);

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indent));
      setError("");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Paste your JSON data into the input box on the left.",
        "Click 'Format / Beautify' to pretty-print the JSON with indentation.",
        "Click 'Minify' to compress the JSON into a single line.",
        "Copy the result with the Copy button.",
        "Any JSON errors will be highlighted with a clear error message.",
      ]}
      about="The ToolNest JSON Formatter validates, formats, and beautifies JSON data instantly. Paste any JSON string and get a properly indented, readable version. Useful for developers debugging APIs, inspecting response payloads, or reading complex nested JSON data. Supports minification too."
    >
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
        <button className="btn-primary" onClick={format}>Format / Beautify</button>
        <button className="btn-secondary" onClick={minify}>Minify</button>
        <button className="btn-secondary" onClick={() => { setInput(""); setOutput(""); setError(""); }}>Clear</button>
        <label style={{ fontSize: 13, color: "#6B6B78", display: "flex", alignItems: "center", gap: 6, marginLeft: "auto" }}>
          Indent:
          <select value={indent} onChange={(e) => setIndent(Number(e.target.value))} style={{ border: "1.5px solid #E2E2DD", borderRadius: 6, padding: "4px 8px", fontSize: 13 }}>
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
            <option value={1}>1 tab</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="label">Input JSON</div>
          <textarea
            className="tool-textarea"
            rows={14}
            placeholder={`{\n  "name": "ToolNest",\n  "free": true\n}`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div className="label">Formatted JSON</div>
            {output && (
              <button onClick={copy} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#FF5C28", display: "flex", alignItems: "center", gap: 4, fontFamily: "Syne, sans-serif", fontWeight: 600 }}>
                {copied ? <><Check size={13} />Copied!</> : <><Copy size={13} />Copy</>}
              </button>
            )}
          </div>
          {error ? (
            <div style={{ background: "#FAECE7", border: "1.5px solid #F5C6B8", borderRadius: 8, padding: 14, color: "#712B13", fontSize: 13, fontFamily: "DM Mono, monospace", minHeight: 180 }}>
              ❌ {error}
            </div>
          ) : (
            <textarea
              className="tool-textarea"
              rows={14}
              readOnly
              value={output}
              placeholder="Formatted JSON will appear here..."
              style={{ background: output ? "#F0FFF8" : "#F5F5F2" }}
            />
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
