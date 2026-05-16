"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "word-counter")!;

export default function WordCounterPage() {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, "").length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 0).length;
  const readingTime = Math.ceil(words / 225);

  const stats = [
    { label: "Words", value: words },
    { label: "Characters", value: chars },
    { label: "Chars (no spaces)", value: charsNoSpaces },
    { label: "Sentences", value: sentences },
    { label: "Paragraphs", value: paragraphs },
    { label: "Reading time", value: `~${readingTime} min` },
  ];

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Type or paste your text into the text box below.",
        "The word count and all other stats update automatically in real time.",
        "Check words, characters, sentences, paragraphs and estimated reading time.",
        "Use the copy button to copy your text.",
      ]}
      about={`The ToolNest Word Counter is a free, instant word counting tool used by students, writers, bloggers and content creators worldwide. It counts words, characters (with and without spaces), sentences, paragraphs and estimates reading time at 225 words per minute — the average adult reading speed. No sign-up, no download. Works entirely in your browser.`}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: "#F5F5F2", borderRadius: 10, padding: "12px 14px", textAlign: "center" }}>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, color: "#FF5C28" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "#6B6B78", fontWeight: 500, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ position: "relative" }}>
        <textarea
          className="tool-textarea"
          rows={10}
          placeholder="Type or paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ minHeight: 220 }}
        />
        <button
          onClick={() => navigator.clipboard.writeText(text)}
          style={{ position: "absolute", top: 10, right: 10, background: "white", border: "1.5px solid #E2E2DD", borderRadius: 6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}
        >
          <Copy size={13} /> Copy
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button className="btn-secondary" onClick={() => setText("")}>Clear</button>
      </div>
    </ToolLayout>
  );
}
