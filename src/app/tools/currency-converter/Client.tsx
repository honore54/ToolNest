"use client";
import { useState, useEffect } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import { RefreshCw } from "lucide-react";

const tool = tools.find((t) => t.slug === "currency-converter")!;
const POPULAR = ["USD","EUR","GBP","JPY","CAD","AUD","CHF","CNY","INR","RWF","KES","NGN","ZAR","BRL","MXN","SGD","AED","SAR","TRY","KRW","EGP","GHS","UGX","TZS","ETB","MAD"];
const CACHE_KEY = "tn_currency_rates";
const CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours

export default function CurrencyConverterClient() {
  const [rates, setRates] = useState<Record<string, number>>({});
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [amount, setAmount] = useState("1");
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState("");
  const [fromCache, setFromCache] = useState(false);

  const loadRates = async (forceRefresh = false) => {
    // Check cache first
    if (!forceRefresh) {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { rates: r, date, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            setRates(r); setLastUpdate(date); setFromCache(true); setLoading(false);
            return;
          }
        }
      } catch {}
    }

    setLoading(true);
    try {
      const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
      const data = await res.json();
      setRates(data.rates);
      setLastUpdate(data.date || "");
      setFromCache(false);
      // Cache for 6 hours
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ rates: data.rates, date: data.date, timestamp: Date.now() }));
      } catch {}
    } catch {
      // If fetch fails, try cache even if stale
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) { const { rates: r, date } = JSON.parse(cached); setRates(r); setLastUpdate(date); setFromCache(true); }
      } catch {}
    }
    setLoading(false);
  };

  useEffect(() => { loadRates(); }, []);

  const swap = () => { const t = from; setFrom(to); setTo(t); };

  const convert = (amt: string, f: string, t: string) => {
    if (!rates[f] || !rates[t]) return "—";
    const usd = parseFloat(amt) / rates[f];
    return (usd * rates[t]).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  };

  const result = convert(amount, from, to);
  const rate1 = convert("1", from, to);

  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Enter the amount you want to convert.",
        "Select the source currency (From) and target currency (To).",
        "The converted amount updates automatically with live rates.",
        "Click the ⇄ button to swap the currencies.",
        "Rates are cached locally for 6 hours to ensure reliability.",
      ]}
      about="The ToolNest Currency Converter uses live exchange rates from ExchangeRate-API to convert between 160+ world currencies including major African currencies like RWF, KES, NGN, GHS, ZAR, ETB, and MAD. Rates are updated daily and cached in your browser for fast, reliable conversions even with limited connectivity.">

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B6B78" }}>
          <RefreshCw size={24} style={{ animation: "spin 1s linear infinite", margin: "0 auto 12px", display: "block" }} />
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          Loading live exchange rates...
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 20 }}>
            <label className="label">Amount</label>
            <input type="number" className="tool-input" value={amount} onChange={e => setAmount(e.target.value)} style={{ fontSize: 22, fontFamily: "DM Mono, monospace", fontWeight: 500 }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 10, alignItems: "end", marginBottom: 20 }}>
            <div>
              <label className="label">From</label>
              <select className="tool-input" value={from} onChange={e => setFrom(e.target.value)} style={{ fontFamily: "DM Mono, monospace", fontSize: 15 }}>
                {POPULAR.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <button onClick={swap} style={{ background: "white", border: "1.5px solid #E2E2DD", borderRadius: 8, padding: "10px 14px", cursor: "pointer", color: "#FF5C28", fontWeight: 700, fontSize: 18, transition: "all 0.15s" }} className="hover:border-orange-400">⇄</button>
            <div>
              <label className="label">To</label>
              <select className="tool-input" value={to} onChange={e => setTo(e.target.value)} style={{ fontFamily: "DM Mono, monospace", fontSize: 15 }}>
                {POPULAR.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div style={{ background: "#111118", borderRadius: 14, padding: "24px 28px", textAlign: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 13, color: "#9999AA", fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 6 }}>{amount} {from} =</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 6vw, 3rem)", color: "#FF5C28", letterSpacing: "-1px" }}>{result} {to}</div>
            <div style={{ fontSize: 13, color: "#6B6B78", marginTop: 10 }}>1 {from} = {rate1} {to}</div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "#6B6B78" }}>
            <span>{fromCache ? "📦 Cached rates · " : "🔴 Live rates · "}Updated: {lastUpdate}</span>
            <button onClick={() => loadRates(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "#FF5C28", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              <RefreshCw size={12} />Refresh rates
            </button>
          </div>
        </>
      )}
    </ToolLayout>
  );
}
