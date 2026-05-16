"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header style={{ background: "white", borderBottom: "1.5px solid #E2E2DD", position: "sticky", top: 0, zIndex: 50 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div style={{ background: "#FF5C28", borderRadius: 8, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Zap size={17} color="white" fill="white" />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: "#111118", letterSpacing: "-0.5px" }}>
              ToolNest
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {[
              { href: "/", label: "Home" },
              { href: "/tools/word-counter", label: "Text Tools" },
              { href: "/tools/json-formatter", label: "Dev Tools" },
              { href: "/tools/pdf-to-word", label: "PDF Tools" },
              { href: "/about", label: "About" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ fontFamily: "DM Sans, sans-serif", fontSize: 14, fontWeight: 500, color: "#6B6B78", textDecoration: "none", transition: "color 0.15s" }}
                className="hover:text-orange-500"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div style={{ borderTop: "1px solid #E2E2DD", paddingTop: 12, paddingBottom: 16 }}>
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/privacy", label: "Privacy Policy" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ display: "block", padding: "8px 0", fontFamily: "DM Sans, sans-serif", fontSize: 15, fontWeight: 500, color: "#111118", textDecoration: "none" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
