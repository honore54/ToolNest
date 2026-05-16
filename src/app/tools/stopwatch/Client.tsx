"use client";
import { useState, useRef, useCallback } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "stopwatch")!;

export default function StopwatchPage() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef<number>(0);

  const fmt = (ms: number) => {
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const c = Math.floor((ms % 1000) / 10);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(c).padStart(2, "0")}`;
  };

  const start = useCallback(() => {
    startRef.current = Date.now() - time;
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setTime(Date.now() - startRef.current);
    }, 10);
  }, [time]);

  const stop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRunning(false);
  }, []);

  const reset = () => {
    stop();
    setTime(0);
    setLaps([]);
  };

  const lap = () => {
    setLaps((l) => [...l, time]);
  };

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Click 'Start' to begin the stopwatch.",
        "Click 'Lap' to record lap times while the stopwatch is running.",
        "Click 'Stop' to pause the timer.",
        "Click 'Reset' to clear the timer and all lap times.",
      ]}
      about="A free online stopwatch with millisecond precision and unlimited lap tracking. ToolNest Stopwatch works entirely in your browser and requires no downloads. Perfect for workouts, cooking, studying, or any timed activity."
    >
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontWeight: 500, fontSize: "clamp(2.5rem, 10vw, 5rem)", color: "#111118", letterSpacing: "-2px", lineHeight: 1 }}>
          {fmt(time)}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 24 }}>
        {!running ? (
          <button className="btn-primary" onClick={start} style={{ minWidth: 100, justifyContent: "center" }}>▶ Start</button>
        ) : (
          <button className="btn-secondary" onClick={stop} style={{ minWidth: 100, justifyContent: "center" }}>⏸ Stop</button>
        )}
        <button className="btn-secondary" onClick={lap} disabled={!running}>⚑ Lap</button>
        <button className="btn-secondary" onClick={reset}>↺ Reset</button>
      </div>

      {laps.length > 0 && (
        <div style={{ background: "#F5F5F2", borderRadius: 8, overflow: "hidden" }}>
          <div style={{ padding: "8px 14px", background: "#E2E2DD", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12, display: "flex", justifyContent: "space-between" }}>
            <span>LAP</span><span>LAP TIME</span><span>TOTAL</span>
          </div>
          {laps.map((lapTime, i) => {
            const prev = i > 0 ? laps[i - 1] : 0;
            return (
              <div key={i} style={{ padding: "8px 14px", borderBottom: "1px solid #E2E2DD", fontFamily: "DM Mono, monospace", fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#6B6B78" }}>#{i + 1}</span>
                <span>{fmt(lapTime - prev)}</span>
                <span style={{ color: "#FF5C28", fontWeight: 600 }}>{fmt(lapTime)}</span>
              </div>
            );
          })}
        </div>
      )}
    </ToolLayout>
  );
}
