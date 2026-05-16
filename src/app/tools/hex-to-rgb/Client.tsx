"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy } from "lucide-react";

const tool = tools.find((t) => t.slug === "hex-to-rgb")!;

export default function HexToRGBPage() {
  const [hex, setHex] = useState("#FF5C28");
  const [copied, setCopied] = useState("");

  const parseHex = (h: string) => {
    const clean = h.replace("#", "");
    if (!/^[0-9A-Fa-f]{3}$|^[0-9A-Fa-f]{6}$/.test(clean)) return null;
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return { r, g, b };
  };

  const toHSL = (r: number, g: number, b: number) => {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rn: h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6; break;
        case gn: h = ((bn - rn) / d + 2) / 6; break;
        case bn: h = ((rn - gn) / d + 4) / 6; break;
      }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const rgb = parseHex(hex);
  const hsl = rgb ? toHSL(rgb.r, rgb.g, rgb.b) : null;

  const copy = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  };

  const outputs = rgb && hsl ? [
    { label: "HEX", value: hex.startsWith("#") ? hex : `#${hex}` },
    { label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: "RGBA", value: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)` },
    { label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { label: "CSS", value: `color: rgb(${rgb.r}, ${rgb.g}, ${rgb.b});` },
  ] : [];

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Enter a HEX color code (with or without #) in the input field.",
        "Or click the color picker to visually select any color.",
        "See the equivalent RGB, RGBA, HSL and CSS values instantly.",
        "Click any copy button to copy that value.",
      ]}
      about="The ToolNest HEX to RGB converter instantly converts hexadecimal color codes to RGB, RGBA, and HSL formats. Used by web developers, UI designers, and graphic artists to translate colors between different CSS formats. Supports both 3-digit and 6-digit HEX codes."
    >
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 24, flexWrap: "wrap" }}>
        <input type="color" value={hex.startsWith("#") ? hex : `#${hex}`} onChange={(e) => setHex(e.target.value)} style={{ width: 60, height: 48, border: "1.5px solid #E2E2DD", borderRadius: 8, cursor: "pointer", padding: 2 }} />
        <div style={{ flex: 1, minWidth: 180 }}>
          <label className="label">HEX Color Code</label>
          <input type="text" className="tool-input" value={hex} onChange={(e) => setHex(e.target.value)} placeholder="#FF5C28" style={{ fontFamily: "DM Mono, monospace" }} />
        </div>
      </div>

      {rgb ? (
        <>
          <div style={{ background: hex.startsWith("#") ? hex : `#${hex}`, borderRadius: 12, height: 80, marginBottom: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {outputs.map((o) => (
              <div key={o.label} style={{ display: "flex", alignItems: "center", gap: 10, background: "#F5F5F2", borderRadius: 8, padding: "10px 14px" }}>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 11, color: "#6B6B78", width: 40, flexShrink: 0, textTransform: "uppercase" }}>{o.label}</span>
                <span style={{ fontFamily: "DM Mono, monospace", fontSize: 13, flex: 1 }}>{o.value}</span>
                <button onClick={() => copy(o.value, o.label)} style={{ background: "none", border: "none", cursor: "pointer", color: copied === o.label ? "#38A169" : "#FF5C28" }}>
                  <Copy size={14} />
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "30px 20px", color: "#6B6B78" }}>Enter a valid HEX color code (e.g. #FF5C28 or #F00)</div>
      )}
    </ToolLayout>
  );
}
