"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle, ArrowRight, Sparkles } from "lucide-react";

const beforeData = {
  score: 38,
  label: "Before JOBRA",
  color: "hsl(var(--destructive))",
  items: [
    { text: "Missing ATS-friendly formatting", type: "bad" as const },
    { text: "No quantified achievements", type: "bad" as const },
    { text: "Generic job descriptions", type: "bad" as const },
    { text: "Missing critical keywords", type: "bad" as const },
    { text: "Poor section structure", type: "bad" as const },
  ],
  breakdown: [
    { label: "FORMAT", value: 25 },
    { label: "SKILLS", value: 40 },
    { label: "EXPERIENCE", value: 35 },
    { label: "KEYWORDS", value: 50 },
  ],
};

const afterData = {
  score: 94,
  label: "After JOBRA",
  color: "hsl(var(--primary))",
  items: [
    { text: "ATS-optimized formatting & structure", type: "good" as const },
    { text: "Quantified achievements with metrics", type: "good" as const },
    { text: "Action-oriented bullet points", type: "good" as const },
    { text: "Industry-specific keywords added", type: "good" as const },
    { text: "Professional section hierarchy", type: "good" as const },
  ],
  breakdown: [
    { label: "FORMAT", value: 95 },
    { label: "SKILLS", value: 92 },
    { label: "EXPERIENCE", value: 90 },
    { label: "KEYWORDS", value: 98 },
  ],
};

function ScoreRing({ score, color, size = 100 }: { score: number; color: string; size?: number }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="hsl(var(--border))" strokeWidth="8" fill="none"
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth="8" fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-foreground">{score}%</span>
        <span className="text-[9px] uppercase tracking-wider font-semibold" style={{ color }}>
          ATS Score
        </span>
      </div>
    </div>
  );
}

function ResumeCard({
  data,
  active,
}: {
  data: typeof beforeData;
  active: boolean;
}) {
  const isBefore = data.score < 50;

  return (
    <div
      className={`rounded-2xl p-6 border transition-all duration-500 ${
        active
          ? isBefore
            ? "bg-card border-destructive/20 shadow-[0_0_30px_rgba(239,68,68,0.05)]"
            : "bg-card border-primary/30 shadow-[0_0_40px_hsl(var(--primary)/0.08)]"
          : "bg-card/50 border-border/50"
      }`}
    >
      <div className="flex items-center gap-4 mb-5">
        <ScoreRing score={data.score} color={data.color} />
        <div>
          <h3
            className="text-lg font-bold text-foreground"
            style={{ fontFamily: "var(--font-abhaya)" }}
          >
            {data.label}
          </h3>
          <p className="text-[12px] text-muted-foreground">
            {isBefore ? "Typical unoptimized resume" : "AI-optimized resume"}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 mb-5">
        {data.items.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5">
            {item.type === "bad" ? (
              <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
            ) : (
              <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            )}
            <span className="text-[13px] text-muted-foreground">{item.text}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {data.breakdown.map((bar, i) => (
          <div key={i}>
            <div className="flex justify-between mb-1">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                {bar.label}
              </span>
              <span className="text-[10px] font-bold text-foreground">{bar.value}%</span>
            </div>
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: active ? `${bar.value}%` : "0%",
                  backgroundColor: bar.value >= 70 ? "hsl(var(--primary))" : "hsl(var(--destructive))",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BeforeAfterSection() {
  const [activeTab, setActiveTab] = useState<"before" | "after">("after");

  return (
    <section className="py-24 px-6 cosmic-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
              Real Results
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight"
            style={{ fontFamily: "var(--font-abhaya)" }}
          >
            See the{" "}
            <span className="bg-gradient-to-r from-primary via-purple-400 to-purple-300 bg-clip-text text-transparent">
              JOBRA difference
            </span>
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed">
            Average score improvement of 56% — turning rejected resumes into interview magnets.
          </p>
        </div>

        {/* Mobile tab toggle */}
        <div className="flex md:hidden justify-center gap-2 mb-6">
          <button
            onClick={() => setActiveTab("before")}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              activeTab === "before"
                ? "bg-destructive/10 border border-destructive/20 text-destructive"
                : "bg-secondary border border-border text-muted-foreground"
            }`}
          >
            Before
          </button>
          <button
            onClick={() => setActiveTab("after")}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              activeTab === "after"
                ? "bg-primary/10 border border-primary/20 text-primary"
                : "bg-secondary border border-border text-muted-foreground"
            }`}
          >
            After
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-center">
          {/* Before */}
          <div className={`${activeTab === "before" ? "block" : "hidden"} md:block`}>
            <ResumeCard data={beforeData} active={true} />
          </div>

          {/* Arrow */}
          <div className="hidden md:flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <ArrowRight className="w-6 h-6 text-primary" />
            </div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
              JOBRA AI
            </span>
          </div>

          {/* After */}
          <div className={`${activeTab === "after" ? "block" : "hidden"} md:block`}>
            <ResumeCard data={afterData} active={true} />
          </div>
        </div>

        <div className="text-center mt-10">
          <p className="text-[12px] text-muted-foreground/60 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary/50 animate-pulse" />
            Based on analysis of 12,000+ resumes processed through JOBRA
          </p>
        </div>
      </div>
    </section>
  );
}
