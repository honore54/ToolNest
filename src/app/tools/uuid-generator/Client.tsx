"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy, RefreshCw, Check } from "lucide-react";

const tool = tools.find((t) => t.slug === "uuid-generator")!;

export default function UUIDPage() {
  const [count, setCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = () => {
    const arr: string[] = [];
    for (let i = 0; i < count; i++) {
      arr.push(crypto.randomUUID());
    }
    setUuids(arr);
  };

  const copy = (uuid: string, i: number) => {
    navigator.clipboard.writeText(uuid);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join("\n"));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Choose how many UUIDs you want to generate (1–50).",
        "Click 'Generate UUIDs' to create random version 4 UUIDs.",
        "Click the copy icon next to any UUID to copy it.",
        "Click 'Copy All' to copy all generated UUIDs at once.",
      ]}
      about="UUID (Universally Unique Identifier) v4 is a randomly generated 128-bit identifier used in databases, APIs, and distributed systems to uniquely identify records without a central authority. This tool uses the browser's built-in crypto.randomUUID() — no server involved, completely private."
    >
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <label className="label">Number of UUIDs: <strong style={{ color: "#FF5C28" }}>{count}</strong></label>
          <input type="range" min={1} max={50} value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ width: "100%", accentColor: "#FF5C28" }} />
        </div>
        <button className="btn-primary" onClick={generate} style={{ marginTop: 20 }}>
          <RefreshCw size={15} />Generate UUIDs
        </button>
        {uuids.length > 1 && <button className="btn-secondary" onClick={copyAll} style={{ marginTop: 20 }}>{copiedAll ? <><Check size={14} />Copied!</> : <><Copy size={14} />Copy All</>}</button>}
      </div>

      {uuids.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {uuids.map((uuid, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "#F5F5F2", borderRadius: 8, padding: "10px 14px" }}>
              <span style={{ fontFamily: "DM Mono, monospace", fontSize: 13, flex: 1, letterSpacing: "0.02em", color: "#111118" }}>{uuid}</span>
              <button onClick={() => copy(uuid, i)} style={{ background: "none", border: "none", cursor: "pointer", color: copied === i ? "#38A169" : "#FF5C28" }}>
                {copied === i ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B6B78", background: "#F5F5F2", borderRadius: 8 }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🆔</div>
          <p>Click &ldquo;Generate UUIDs&rdquo; to start</p>
          <p style={{ fontSize: 12, marginTop: 4, fontFamily: "DM Mono, monospace", color: "#9999AA" }}>e.g. 550e8400-e29b-41d4-a716-446655440000</p>
        </div>
      )}
    </ToolLayout>
  );
}
