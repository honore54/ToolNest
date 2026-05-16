"use client";
import { useState, useEffect } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { Copy, RefreshCw } from "lucide-react";

const tool = tools.find((t) => t.slug === "my-ip")!;

interface IPData {
  ip: string;
  city?: string;
  region?: string;
  country_name?: string;
  org?: string;
  timezone?: string;
  latitude?: number;
  longitude?: number;
}

export default function MyIPPage() {
  const [data, setData] = useState<IPData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const fetchIP = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://ipapi.co/json/");
      const json = await res.json();
      setData(json);
    } catch {
      try {
        const res2 = await fetch("https://api.ipify.org?format=json");
        const json2 = await res2.json();
        setData({ ip: json2.ip });
      } catch {
        setData(null);
      }
    }
    setLoading(false);
  };

  useEffect(() => { fetchIP(); }, []);

  const copyIP = () => {
    if (data?.ip) {
      navigator.clipboard.writeText(data.ip);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const info = [
    { label: "IP Address", value: data?.ip },
    { label: "City", value: data?.city },
    { label: "Region", value: data?.region },
    { label: "Country", value: data?.country_name },
    { label: "ISP / Org", value: data?.org },
    { label: "Timezone", value: data?.timezone },
    { label: "Latitude", value: data?.latitude?.toString() },
    { label: "Longitude", value: data?.longitude?.toString() },
  ];

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Your public IP address is detected automatically when the page loads.",
        "See additional details like your city, country, ISP and timezone.",
        "Click the copy button to copy your IP address to clipboard.",
        "Click 'Refresh' to re-detect your current IP address.",
      ]}
      about="Your public IP address is the address your Internet Service Provider assigns to your connection, visible to every website you visit. This tool uses the ipapi.co service to detect your IP and show location details like city, country, ISP and timezone. Your IP can change if you reconnect or use a VPN."
    >
      {loading ? (
        <div style={{ textAlign: "center", padding: "50px 20px" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🌐</div>
          <p style={{ color: "#6B6B78" }}>Detecting your IP address...</p>
        </div>
      ) : data ? (
        <div>
          <div style={{ background: "#111118", borderRadius: 12, padding: 28, textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 12, color: "#9999AA", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.06em", marginBottom: 8 }}>YOUR IP ADDRESS</div>
            <div style={{ fontFamily: "DM Mono, monospace", fontWeight: 500, fontSize: "clamp(1.5rem, 5vw, 2.5rem)", color: "#FF5C28", letterSpacing: "0.05em", marginBottom: 16 }}>
              {data.ip}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
              <button className="btn-primary" onClick={copyIP}>
                <Copy size={14} />{copied ? "Copied!" : "Copy IP"}
              </button>
              <button className="btn-secondary" onClick={fetchIP}>
                <RefreshCw size={14} />Refresh
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
            {info.filter((i) => i.value).map((item) => (
              <div key={item.label} style={{ background: "#F5F5F2", borderRadius: 8, padding: "12px 14px" }}>
                <div style={{ fontSize: 11, color: "#6B6B78", fontWeight: 600, fontFamily: "Syne, sans-serif", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.label}</div>
                <div style={{ fontSize: 14, color: "#111118", fontWeight: 500, wordBreak: "break-all" }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "50px 20px", color: "#6B6B78" }}>
          <p>Could not detect IP. Please check your connection and refresh.</p>
          <button className="btn-primary" onClick={fetchIP} style={{ marginTop: 16 }}>Try Again</button>
        </div>
      )}
    </ToolLayout>
  );
}
