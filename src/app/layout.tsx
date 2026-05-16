import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://toolnest.app"),
  title: { default: "ToolNest — Free Online Tools for Everyone", template: "%s | ToolNest" },
  description: "65+ free online tools for text, PDF, images, calculators, converters and more. No sign-up, no downloads. Works in your browser instantly.",
  keywords: "free online tools, word counter, pdf tools, calculators, unit converter, password generator, json formatter, qr code generator",
  authors: [{ name: "ToolNest" }],
  creator: "ToolNest",
  openGraph: {
    title: "ToolNest — 65+ Free Online Tools",
    description: "Word counter, JSON formatter, PDF tools, calculators, converters and more. 100% free, no sign-up.",
    url: "https://toolnest.app",
    siteName: "ToolNest",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ToolNest — Free Online Tools",
    description: "65+ free browser-based tools. No sign-up required.",
    creator: "@toolnest",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main style={{ minHeight: "calc(100vh - 56px)" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
