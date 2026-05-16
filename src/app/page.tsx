"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { tools, categories } from "@/lib/tools";
import { Search, Zap, ArrowRight } from "lucide-react";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    return tools.filter((t) => {
      const matchCat = activeCategory === "all" || t.category === activeCategory;
      const matchQ =
        !query ||
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.description.toLowerCase().includes(query.toLowerCase()) ||
        t.keywords.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [query, activeCategory]);

  const grouped = useMemo(() => {
    const g: Record<string, typeof tools> = {};
    filtered.forEach((t) => {
      if (!g[t.category]) g[t.category] = [];
      g[t.category].push(t);
    });
    return g;
  }, [filtered]);

  const catLabels: Record<string, string> = {
    calculator: "Calculators",
    ai: "AI & Text Tools",
    developer: "Developer Tools",
    converter: "Converters",
    security: "Security & Privacy",
    social: "Social Media Tools",
    productivity: "Productivity",
    pdf: "PDF Tools",
    image: "Image Tools",
  };

  const catColors: Record<string, { bg: string; text: string }> = {
    calculator: { bg: "#FAEEDA", text: "#633806" },
    ai: { bg: "#FBEAF0", text: "#72243E" },
    developer: { bg: "#E1F5EE", text: "#085041" },
    converter: { bg: "#FCEBEB", text: "#791F1F" },
    security: { bg: "#FAECE7", text: "#712B13" },
    social: { bg: "#EAF3DE", text: "#27500A" },
    productivity: { bg: "#EEEDFE", text: "#3C3489" },
    pdf: { bg: "#E6F1FB", text: "#0C447C" },
    image: { bg: "#EAF3DE", text: "#27500A" },
  };

  return (
    <div>
      {/* Hero */}
      <div style={{ background: "#111118", position: "relative", overflow: "hidden", paddingTop: 64, paddingBottom: 72 }}>
        {/* Decorative */}
        <div style={{ position: "absolute", top: -60, right: -60, width: 400, height: 400, background: "radial-gradient(circle, rgba(255,92,40,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -80, left: -40, width: 300, height: 300, background: "radial-gradient(circle, rgba(255,92,40,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" style={{ position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,92,40,0.15)", color: "#FF5C28", fontSize: 12, fontWeight: 600, padding: "5px 14px", borderRadius: 20, marginBottom: 20, border: "1px solid rgba(255,92,40,0.3)", fontFamily: "Syne, sans-serif", letterSpacing: "0.04em" }}>
            <Zap size={12} fill="#FF5C28" /> 65+ FREE TOOLS — NO SIGN-UP REQUIRED
          </div>

          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 6vw, 3.5rem)", color: "white", lineHeight: 1.15, marginBottom: 16, letterSpacing: "-1px" }}>
            Free Online Tools
            <br />
            <span style={{ color: "#FF5C28" }}>For Everyone, Everywhere</span>
          </h1>

          <p style={{ fontSize: "clamp(15px, 2vw, 17px)", color: "#AAAABC", marginBottom: 36, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.7 }}>
            65+ free tools for PDF, text, images, calculations, and coding. No downloads. No sign-up. Works right in your browser.
          </p>

          {/* Search */}
          <div style={{ maxWidth: 520, margin: "0 auto", position: "relative" }}>
            <Search size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#6B6B78" }} />
            <input
              type="text"
              placeholder="Search tools... e.g. 'pdf', 'calculator', 'QR code'"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: "100%", background: "white", border: "none", borderRadius: 12, padding: "14px 16px 14px 46px", fontSize: 15, fontFamily: "DM Sans, sans-serif", outline: "none", color: "#111118", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }}
            />
          </div>

          {/* Stats */}
          <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 36, flexWrap: "wrap" }}>
            {[
              { val: "65+", label: "Free Tools" },
              { val: "0", label: "Sign-up Required" },
              { val: "100%", label: "Browser-based" },
              { val: "∞", label: "Completely Free" },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, color: "#FF5C28" }}>{s.val}</div>
                <div style={{ fontSize: 12, color: "#9999AA" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category filters */}
      <div style={{ background: "white", borderBottom: "1.5px solid #E2E2DD", overflowX: "auto" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ display: "flex", gap: 4, paddingTop: 12, paddingBottom: 12, whiteSpace: "nowrap" }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 20,
                  border: "1.5px solid",
                  borderColor: activeCategory === cat.id ? "#FF5C28" : "#E2E2DD",
                  background: activeCategory === cat.id ? "#FF5C28" : "transparent",
                  color: activeCategory === cat.id ? "white" : "#6B6B78",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 600,
                  fontSize: 12,
                  cursor: "pointer",
                  transition: "all 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tools grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {query && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#6B6B78" }}>
            <p style={{ fontSize: 18, fontFamily: "Syne, sans-serif", fontWeight: 700 }}>No tools found for &quot;{query}&quot;</p>
            <p style={{ fontSize: 14, marginTop: 8 }}>Try a different search term</p>
          </div>
        )}

        {Object.entries(grouped).map(([cat, catTools]) => (
          <div key={cat} style={{ marginBottom: 48 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: "#111118", margin: 0 }}>
                {catLabels[cat] || cat}
              </h2>
              <span style={{ background: catColors[cat]?.bg || "#F5F5F2", color: catColors[cat]?.text || "#333", fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 10 }}>
                {catTools.length} tools
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {catTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  style={{ textDecoration: "none", display: "block" }}
                >
                  <div
                    style={{ background: "white", border: "1.5px solid #E2E2DD", borderRadius: 12, padding: 20, height: "100%", transition: "all 0.2s", cursor: "pointer" }}
                    className="hover:border-orange-300 hover:shadow-md hover:-translate-y-0.5"
                  >
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{tool.icon}</div>
                    <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#111118", marginBottom: 6, lineHeight: 1.3 }}>
                      {tool.name}
                    </h3>
                    <p style={{ fontSize: 12, color: "#6B6B78", lineHeight: 1.5, margin: 0 }}>
                      {tool.description}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 12, color: "#FF5C28", fontSize: 12, fontWeight: 600, fontFamily: "Syne, sans-serif" }}>
                      Use tool <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* Bottom ad slot */}
        <div className="ad-slot ad-slot-horizontal mt-8" style={{ width: "100%" }}>
          <span>Advertisement</span>
        </div>
      </div>
    </div>
  );
}
