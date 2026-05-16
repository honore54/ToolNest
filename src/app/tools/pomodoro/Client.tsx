"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "pomodoro")!;

type Phase = "work" | "short" | "long";

const PHASES: Record<Phase, { label: string; duration: number; color: string }> = {
  work: { label: "Focus Time", duration: 25 * 60, color: "#FF5C28" },
  short: { label: "Short Break", duration: 5 * 60, color: "#38A169" },
  long: { label: "Long Break", duration: 15 * 60, color: "#2B6CB0" },
};

export default function PomodoroPage() {
  const [phase, setPhase] = useState<Phase>("work");
  const [timeLeft, setTimeLeft] = useState(PHASES.work.duration);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const current = PHASES[phase];
  const pct = ((current.duration - timeLeft) / current.duration) * 100;
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");

  const stop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRunning(false);
  }, []);

  const start = () => {
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          stop();
          if (phase === "work") setSessions((s) => s + 1);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const reset = () => {
    stop();
    setTimeLeft(current.duration);
  };

  const switchPhase = (p: Phase) => {
    stop();
    setPhase(p);
    setTimeLeft(PHASES[p].duration);
  };

  useEffect(() => { return () => { if (intervalRef.current) clearInterval(intervalRef.current); }; }, []);

  const radius = 90;
  const circumference = 2 * Math.PI * radius;

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Click 'Focus Time' for a 25-minute work session.",
        "Click Start to begin the timer.",
        "When the timer ends, take a 5-minute short break.",
        "After 4 sessions, take a 15-minute long break.",
        "Track your completed sessions below the timer.",
      ]}
      about="The Pomodoro Technique is a time management method developed by Francesco Cirillo. Work for 25 minutes, take a 5-minute break, and after 4 sessions take a longer break. This cycle improves focus, reduces mental fatigue, and increases productivity. ToolNest Pomodoro Timer is completely free and works in your browser."
    >
      {/* Phase buttons */}
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 28 }}>
        {(Object.keys(PHASES) as Phase[]).map((p) => (
          <button key={p} onClick={() => switchPhase(p)} style={{ padding: "8px 16px", borderRadius: 20, border: `1.5px solid ${phase === p ? PHASES[p].color : "#E2E2DD"}`, background: phase === p ? PHASES[p].color : "white", color: phase === p ? "white" : "#6B6B78", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12, cursor: "pointer", transition: "all 0.15s" }}>
            {PHASES[p].label}
          </button>
        ))}
      </div>

      {/* Circular timer */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
        <div style={{ position: "relative", width: 220, height: 220 }}>
          <svg width="220" height="220" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="110" cy="110" r={radius} fill="none" stroke="#E2E2DD" strokeWidth="10" />
            <circle cx="110" cy="110" r={radius} fill="none" stroke={current.color} strokeWidth="10" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - pct / 100)} strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.5s" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 42, color: "#111118", letterSpacing: "-2px" }}>{mins}:{secs}</div>
            <div style={{ fontSize: 12, color: "#6B6B78", fontWeight: 500 }}>{current.label}</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 20 }}>
        {!running ? (
          <button className="btn-primary" onClick={start} style={{ minWidth: 120, justifyContent: "center" }}>▶ Start</button>
        ) : (
          <button className="btn-secondary" onClick={stop} style={{ minWidth: 120, justifyContent: "center" }}>⏸ Pause</button>
        )}
        <button className="btn-secondary" onClick={reset}>↺ Reset</button>
      </div>

      {/* Sessions */}
      <div style={{ textAlign: "center", background: "#F5F5F2", borderRadius: 8, padding: "12px 20px" }}>
        <span style={{ fontSize: 13, color: "#6B6B78" }}>Sessions completed: </span>
        <strong style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: "#FF5C28" }}>{sessions}</strong>
        <span style={{ marginLeft: 8 }}>{Array(sessions % 4).fill("🍅").join("")}</span>
      </div>
    </ToolLayout>
  );
}
