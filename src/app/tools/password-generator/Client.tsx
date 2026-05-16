"use client";
import { useState, useCallback } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy, RefreshCw, Check } from "lucide-react";

const tool = tools.find((t) => t.slug === "password-generator")!;

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [count, setCount] = useState(1);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);

  const generate = useCallback(() => {
    let chars = "";
    if (useUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (useNumbers) chars += "0123456789";
    if (useSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    if (!chars) return;

    const arr: string[] = [];
    for (let i = 0; i < count; i++) {
      let pwd = "";
      const array = new Uint32Array(length);
      crypto.getRandomValues(array);
      for (let j = 0; j < length; j++) {
        pwd += chars[array[j] % chars.length];
      }
      arr.push(pwd);
    }
    setPasswords(arr);
  }, [length, useUpper, useLower, useNumbers, useSymbols, count]);

  const strength = (pwd: string) => {
    let s = 0;
    if (pwd.length >= 8) s++;
    if (pwd.length >= 12) s++;
    if (/[A-Z]/.test(pwd)) s++;
    if (/[0-9]/.test(pwd)) s++;
    if (/[^A-Za-z0-9]/.test(pwd)) s++;
    return s;
  };

  const strengthLabel = (s: number) => {
    if (s <= 2) return { label: "Weak", color: "#E53E3E" };
    if (s === 3) return { label: "Fair", color: "#DD6B20" };
    if (s === 4) return { label: "Good", color: "#38A169" };
    return { label: "Strong", color: "#2B6CB0" };
  };

  const copy = (pwd: string, i: number) => {
    navigator.clipboard.writeText(pwd);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  };

  const options = [
    { label: "Uppercase (A-Z)", val: useUpper, set: setUseUpper },
    { label: "Lowercase (a-z)", val: useLower, set: setUseLower },
    { label: "Numbers (0-9)", val: useNumbers, set: setUseNumbers },
    { label: "Symbols (!@#$)", val: useSymbols, set: setUseSymbols },
  ];

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Adjust the password length using the slider (8–64 characters).",
        "Select which character types to include: uppercase, lowercase, numbers, symbols.",
        "Choose how many passwords to generate at once.",
        "Click 'Generate Password' and copy your chosen password.",
      ]}
      about="The ToolNest Password Generator creates strong, cryptographically random passwords using your browser's built-in Web Crypto API. No passwords are ever sent to a server — everything happens locally. Use it to create strong passwords for accounts, Wi-Fi, and services."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="label">Password length: <strong style={{ color: "#FF5C28" }}>{length}</strong></label>
          <input type="range" min={8} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} style={{ width: "100%", accentColor: "#FF5C28" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6B6B78" }}><span>8</span><span>64</span></div>
        </div>
        <div>
          <label className="label">Number of passwords: <strong style={{ color: "#FF5C28" }}>{count}</strong></label>
          <input type="range" min={1} max={10} value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ width: "100%", accentColor: "#FF5C28" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6B6B78" }}><span>1</span><span>10</span></div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {options.map((opt) => (
          <label key={opt.label} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, background: opt.val ? "#FFF0EB" : "#F5F5F2", border: `1.5px solid ${opt.val ? "#FF5C28" : "#E2E2DD"}`, borderRadius: 8, padding: "8px 12px" }}>
            <input type="checkbox" checked={opt.val} onChange={(e) => opt.set(e.target.checked)} style={{ accentColor: "#FF5C28" }} />
            {opt.label}
          </label>
        ))}
      </div>

      <button className="btn-primary" onClick={generate} style={{ width: "100%", justifyContent: "center", marginBottom: 20, padding: 14 }}>
        <RefreshCw size={15} /> Generate Password{count > 1 ? "s" : ""}
      </button>

      {passwords.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {passwords.map((pwd, i) => {
            const s = strength(pwd);
            const sl = strengthLabel(s);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "#F5F5F2", borderRadius: 8, padding: "10px 14px" }}>
                <span style={{ fontFamily: "DM Mono, monospace", fontSize: 14, flex: 1, wordBreak: "break-all" }}>{pwd}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: sl.color, whiteSpace: "nowrap" }}>{sl.label}</span>
                <button onClick={() => copy(pwd, i)} style={{ background: "none", border: "none", cursor: "pointer", color: copied === i ? "#38A169" : "#FF5C28", display: "flex", alignItems: "center" }}>
                  {copied === i ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </ToolLayout>
  );
}
