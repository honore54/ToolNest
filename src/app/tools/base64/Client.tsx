"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "base64")!;

export default function Base64Page() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");

  const process = (m: "encode" | "decode", val?: string) => {
    const text = val !== undefined ? val : input;
    setError("");
    try {
      if (m === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(text))));
      } else {
        setOutput(decodeURIComponent(escape(atob(text))));
      }
    } catch {
      setError(m === "decode" ? "Invalid Base64 string" : "Encoding error");
      setOutput("");
    }
  };

  const handleInput = (val: string) => {
    setInput(val);
    process(mode, val);
  };

  const setModeAndProcess = (m: "encode" | "decode") => {
    setMode(m);
    process(m);
  };

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Choose 'Encode' to convert text to Base64, or 'Decode' to convert Base64 back to text.",
        "Type or paste your input text in the left box.",
        "The result appears instantly in the right box.",
        "Click the copy button to copy the output.",
      ]}
      about="Base64 is a binary-to-text encoding scheme used to transmit binary data over text-based media like email or JSON APIs. ToolNest Base64 Encoder/Decoder converts text to and from Base64 format entirely in your browser — no data is sent to any server."
    >
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {(["encode", "decode"] as const).map((m) => (
          <button key={m} onClick={() => setModeAndProcess(m)} style={{ flex: 1, padding: 10, borderRadius: 8, border: `1.5px solid ${mode === m ? "#FF5C28" : "#E2E2DD"}`, background: mode === m ? "#FF5C28" : "white", color: mode === m ? "white" : "#6B6B78", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer", textTransform: "capitalize" }}>
            {m === "encode" ? "Text → Base64" : "Base64 → Text"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="label">{mode === "encode" ? "Plain Text" : "Base64 Input"}</div>
          <textarea className="tool-textarea" rows={10} value={input} onChange={(e) => handleInput(e.target.value)} placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 to decode..."} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div className="label">{mode === "encode" ? "Base64 Output" : "Decoded Text"}</div>
            {output && <button onClick={() => navigator.clipboard.writeText(output)} style={{ background: "none", border: "none", cursor: "pointer", color: "#FF5C28", display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600 }}><Copy size={13} />Copy</button>}
          </div>
          {error ? (
            <div style={{ background: "#FAECE7", border: "1.5px solid #F5C6B8", borderRadius: 8, padding: 14, color: "#712B13", fontSize: 13, minHeight: 160 }}>❌ {error}</div>
          ) : (
            <textarea className="tool-textarea" rows={10} readOnly value={output} placeholder="Result will appear here..." style={{ background: output ? "#F0FFF8" : "#F5F5F2" }} />
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
