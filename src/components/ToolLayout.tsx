import Link from "next/link";
import { Tool } from "@/lib/tools";
import { ChevronRight } from "lucide-react";

interface ToolLayoutProps {
  tool: Tool;
  relatedTools: Tool[];
  children: React.ReactNode;
  howToUse: string[];
  about: string;
  seoText?: string;
}

export default function ToolLayout({ tool, relatedTools, children, howToUse, about }: ToolLayoutProps) {
  const categoryColors: Record<string, string> = {
    calculator: "#FAEEDA", ai: "#FBEAF0", developer: "#E1F5EE",
    converter: "#FCEBEB", security: "#FAECE7", social: "#EAF3DE",
    productivity: "#EEEDFE", pdf: "#E6F1FB", image: "#EAF3DE",
  };
  const categoryText: Record<string, string> = {
    calculator: "#633806", ai: "#72243E", developer: "#085041",
    converter: "#791F1F", security: "#712B13", social: "#27500A",
    productivity: "#3C3489", pdf: "#0C447C", image: "#27500A",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 24, fontSize: 13, color: "#6B6B78" }}>
        <Link href="/" style={{ textDecoration: "none", color: "#6B6B78" }} className="hover:text-orange-500">Home</Link>
        <ChevronRight size={14} />
        <Link href="/" style={{ textDecoration: "none", color: "#6B6B78" }} className="hover:text-orange-500">
          {tool.category.charAt(0).toUpperCase() + tool.category.slice(1)}
        </Link>
        <ChevronRight size={14} />
        <span style={{ color: "#111118", fontWeight: 500 }}>{tool.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2">
          <div style={{ marginBottom: 28 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: categoryColors[tool.category] || "#F5F5F2", color: categoryText[tool.category] || "#333", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {tool.icon} {tool.category}
            </span>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 800, color: "#111118", marginBottom: 8, lineHeight: 1.2 }}>
              {tool.name}
            </h1>
            <p style={{ fontSize: 16, color: "#444450", margin: 0, lineHeight: 1.7 }}>{tool.description}. This tool is completely free — no sign-up, no download. Works directly in your browser on desktop and mobile.</p>
          </div>

          {/* Ad top */}
          <div className="ad-slot ad-slot-horizontal mb-6" style={{ width: "100%" }}><span>Advertisement</span></div>

          {/* Tool */}
          <div style={{ background: "white", border: "1.5px solid #E2E2DD", borderRadius: 16, padding: 28, marginBottom: 28 }}>
            {children}
          </div>

          {/* How to use */}
          <div style={{ background: "#F5F5F2", borderRadius: 12, padding: 24, marginBottom: 24 }}>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 14, color: "#111118" }}>
              How to use the {tool.name}
            </h2>
            <ol style={{ paddingLeft: 20, margin: 0 }}>
              {howToUse.map((step, i) => (
                <li key={i} style={{ marginBottom: 10, fontSize: 14, color: "#444450", lineHeight: 1.6 }}>{step}</li>
              ))}
            </ol>
          </div>

          {/* About - SEO text Google can read */}
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 12, color: "#111118" }}>
              About the {tool.name}
            </h2>
            <p style={{ fontSize: 14, color: "#444450", lineHeight: 1.8 }}>{about}</p>
            <p style={{ fontSize: 14, color: "#444450", lineHeight: 1.8, marginTop: 12 }}>
              ToolNest provides this {tool.name.toLowerCase()} for free as part of our collection of {'>'}65 online tools. 
              All tools are browser-based, meaning your data never leaves your device. 
              No account, no subscription, and no software installation required — just open the page and start using it.
            </p>
          </div>

          {/* FAQ section — great for Google */}
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 16, color: "#111118" }}>
              Frequently Asked Questions
            </h2>
            {[
              { q: `Is the ${tool.name} free?`, a: `Yes, completely free. No sign-up, no subscription, no hidden fees.` },
              { q: `Does the ${tool.name} work on mobile?`, a: `Yes. The tool is fully responsive and works on all devices including phones and tablets.` },
              { q: `Is my data safe when I use this tool?`, a: `Yes. All processing happens in your browser. Your data is never sent to any server.` },
            ].map((faq, i) => (
              <div key={i} style={{ marginBottom: 14, background: "#F5F5F2", borderRadius: 8, padding: "12px 16px" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 14, color: "#111118", marginBottom: 4 }}>Q: {faq.q}</div>
                <div style={{ fontSize: 13, color: "#444450", lineHeight: 1.6 }}>A: {faq.a}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="ad-slot ad-slot-square mb-6"><span>Advertisement</span></div>

          {relatedTools.length > 0 && (
            <div style={{ background: "white", border: "1.5px solid #E2E2DD", borderRadius: 12, padding: 20, marginBottom: 16 }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 14, color: "#111118" }}>
                Related Tools
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {relatedTools.map((t) => (
                  <Link key={t.slug} href={`/tools/${t.slug}`} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#F5F5F2", borderRadius: 8, textDecoration: "none", transition: "all 0.15s" }} className="hover:bg-orange-50">
                    <span style={{ fontSize: 20 }}>{t.icon}</span>
                    <div>
                      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13, color: "#111118" }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: "#6B6B78", marginTop: 1 }}>{t.description.slice(0, 45)}...</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Popular tools box */}
          <div style={{ background: "#111118", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "white", marginBottom: 12 }}>🔥 Popular Tools</h3>
            {[
              { name: "What Is My IP", slug: "my-ip", icon: "🌐" },
              { name: "Word Counter", slug: "word-counter", icon: "📝" },
              { name: "JSON Formatter", slug: "json-formatter", icon: "⚙️" },
              { name: "Age Calculator", slug: "age-calculator", icon: "🎂" },
              { name: "Password Generator", slug: "password-generator", icon: "🔒" },
            ].map((t) => (
              <Link key={t.slug} href={`/tools/${t.slug}`} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid #222230", textDecoration: "none" }}>
                <span>{t.icon}</span>
                <span style={{ fontSize: 13, color: "#CCCCDD" }} className="hover:text-white">{t.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
