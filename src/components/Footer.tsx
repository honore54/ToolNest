import Link from "next/link";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#111118", color: "white", marginTop: 80, paddingTop: 48, paddingBottom: 32 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div style={{ background: "#FF5C28", borderRadius: 8, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Zap size={15} color="white" fill="white" />
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 17, letterSpacing: "-0.5px" }}>ToolNest</span>
            </div>
            <p style={{ fontSize: 13, color: "#9999AA", lineHeight: 1.6, maxWidth: 220 }}>
              Free online tools for everyone. No sign-up, no downloads, works in your browser.
            </p>
          </div>

          {[
            {
              title: "Popular Tools",
              links: [
                { href: "/tools/word-counter", label: "Word Counter" },
                { href: "/tools/my-ip", label: "What Is My IP" },
                { href: "/tools/json-formatter", label: "JSON Formatter" },
                { href: "/tools/password-generator", label: "Password Generator" },
                { href: "/tools/qr-code-generator", label: "QR Code Generator" },
              ],
            },
            {
              title: "Calculators",
              links: [
                { href: "/tools/age-calculator", label: "Age Calculator" },
                { href: "/tools/loan-calculator", label: "Loan Calculator" },
                { href: "/tools/bmi-calculator", label: "BMI Calculator" },
                { href: "/tools/percentage-calculator", label: "Percentage Calculator" },
                { href: "/tools/tip-calculator", label: "Tip Calculator" },
              ],
            },
            {
              title: "Company",
              links: [
                { href: "/about", label: "About Us" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/contact", label: "Contact" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.05em", textTransform: "uppercase", color: "#9999AA", marginBottom: 12 }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map((l) => (
                  <li key={l.href} style={{ marginBottom: 8 }}>
                    <Link href={l.href} style={{ fontSize: 13, color: "#CCCCDD", textDecoration: "none" }} className="hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #222230", paddingTop: 20, display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 12, color: "#6B6B78", margin: 0 }}>
            © {new Date().getFullYear()} ToolNest. All rights reserved. Free online tools for the world.
          </p>
          <p style={{ fontSize: 12, color: "#6B6B78", margin: 0 }}>
            No sign-up · No downloads · 100% Free
          </p>
        </div>
      </div>
    </footer>
  );
}
