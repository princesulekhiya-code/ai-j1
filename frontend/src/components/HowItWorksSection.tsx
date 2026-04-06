"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

/* ─── Custom SVG icons — unique, not generic Lucide ─── */

function IconUpload({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="3" y="12" width="20" height="12" rx="2.5" stroke={c} strokeWidth="1.6" />
      <path d="M13 3v12M9 7l4-4 4 4" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="8" y="17" width="10" height="1.5" rx="0.75" fill={c} opacity={0.3} />
      <rect x="8" y="20" width="6" height="1.5" rx="0.75" fill={c} opacity={0.2} />
    </svg>
  );
}

function IconATS({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="10" stroke={c} strokeWidth="1.4" opacity={0.25} />
      <path d="M13 3a10 10 0 0 1 8.66 5" stroke={c} strokeWidth="2" strokeLinecap="round" />
      <circle cx="13" cy="13" r="6" stroke={c} strokeWidth="1.4" opacity={0.35} />
      <circle cx="13" cy="13" r="2" fill={c} />
      <path d="M13 7v2M13 17v2M7 13h2M17 13h2" stroke={c} strokeWidth="1" strokeLinecap="round" opacity={0.3} />
    </svg>
  );
}

function IconAI({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <path d="M13 2l2.5 5 5.5.8-4 3.9 1 5.5L13 14.5 7.9 17.2l1-5.5-4-3.9 5.5-.8z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="13" cy="10" r="2" fill={c} opacity={0.4} />
      <path d="M8 22h10M10 24h6" stroke={c} strokeWidth="1.2" strokeLinecap="round" opacity={0.3} />
    </svg>
  );
}

function IconTemplate({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="2" y="3" width="10" height="13" rx="1.5" stroke={c} strokeWidth="1.4" />
      <rect x="14" y="3" width="10" height="13" rx="1.5" stroke={c} strokeWidth="1.4" opacity={0.45} />
      <rect x="4" y="5.5" width="6" height="1.2" rx="0.6" fill={c} opacity={0.5} />
      <rect x="4" y="8" width="4" height="1" rx="0.5" fill={c} opacity={0.3} />
      <rect x="4" y="10" width="5" height="1" rx="0.5" fill={c} opacity={0.2} />
      <path d="M8 20l2-2h6l2 2" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
      <rect x="9" y="20" width="8" height="4" rx="1" stroke={c} strokeWidth="1.2" opacity={0.3} />
    </svg>
  );
}

function IconJob({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="3" y="8" width="20" height="14" rx="2.5" stroke={c} strokeWidth="1.5" />
      <path d="M9 8V6a4 4 0 0 1 8 0v2" stroke={c} strokeWidth="1.5" />
      <circle cx="13" cy="15" r="2.5" stroke={c} strokeWidth="1.3" />
      <path d="M13 17.5v2" stroke={c} strokeWidth="1.3" strokeLinecap="round" />
      <rect x="6" y="11" width="3" height="1" rx="0.5" fill={c} opacity={0.25} />
      <rect x="17" y="11" width="3" height="1" rx="0.5" fill={c} opacity={0.25} />
    </svg>
  );
}

function IconPrep({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="3" y="2" width="14" height="18" rx="2" stroke={c} strokeWidth="1.4" />
      <rect x="6" y="5" width="8" height="1.2" rx="0.6" fill={c} opacity={0.5} />
      <rect x="6" y="8" width="6" height="1" rx="0.5" fill={c} opacity={0.3} />
      <rect x="6" y="10.5" width="7" height="1" rx="0.5" fill={c} opacity={0.3} />
      <rect x="6" y="13" width="5" height="1" rx="0.5" fill={c} opacity={0.2} />
      <circle cx="20" cy="18" r="5" stroke={c} strokeWidth="1.4" />
      <path d="M20 15.5v3l2 1.5" stroke={c} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconInterview({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="3" y="5" width="20" height="14" rx="2.5" stroke={c} strokeWidth="1.5" />
      <circle cx="13" cy="11" r="3" stroke={c} strokeWidth="1.3" />
      <path d="M9 17a4 4 0 0 1 8 0" stroke={c} strokeWidth="1.2" />
      <rect x="3" y="5" width="20" height="3" rx="1.5" fill={c} opacity={0.08} />
      <circle cx="5.5" cy="6.5" r="0.7" fill={c} opacity={0.3} />
      <circle cx="7.5" cy="6.5" r="0.7" fill={c} opacity={0.3} />
      <path d="M8 22h10" stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity={0.25} />
    </svg>
  );
}

function IconMentor({ active }: { active: boolean }) {
  const c = active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.35)";
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="9" cy="8" r="3.5" stroke={c} strokeWidth="1.4" />
      <path d="M3 20a6 6 0 0 1 12 0" stroke={c} strokeWidth="1.4" />
      <circle cx="19" cy="9" r="2.8" stroke={c} strokeWidth="1.2" opacity={0.5} />
      <path d="M15 20a5 5 0 0 1 8 0" stroke={c} strokeWidth="1.2" opacity={0.4} />
      <path d="M15 4l1.5 1 1.5-1" stroke={c} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
      <path d="M20 15l-3-1" stroke={c} strokeWidth="1" strokeLinecap="round" opacity={0.3} />
    </svg>
  );
}

const iconComponents = [IconUpload, IconATS, IconAI, IconTemplate, IconJob, IconInterview, IconMentor];

const steps = [
  {
    num: 1,
    title: "Upload Your Resume",
    desc: "Upload your resume (PDF/DOCX) with a job description, specific role, or for a general ATS scan — three analysis modes to match your needs.",
    tags: ["With JD", "With Role", "General Scan"],
    accent: "#8b5cf6",
  },
  {
    num: 2,
    title: "ATS Score & Suggestions",
    desc: "AI analyzes your resume against ATS systems — detailed score breakdown for Format, Skills, Experience, Keywords — plus actionable improvement suggestions.",
    tags: ["ATS Score", "Breakdown", "Keywords", "Suggestions"],
    accent: "#3b82f6",
  },
  {
    num: 3,
    title: "AI Upgrades Your Resume",
    desc: "JOBRA AI rewrites your resume — adding quantified achievements, industry keywords, action verbs, and proper ATS formatting. Automatic and instant.",
    tags: ["AI Rewrite", "Keywords", "Achievements"],
    accent: "#6366f1",
  },
  {
    num: 4,
    title: "Choose a Template",
    desc: "Pick from 22 professional resume templates. Your AI-improved data is auto-filled. Customize, preview, and export as PDF.",
    tags: ["22 Templates", "Auto-Fill", "PDF Export"],
    accent: "#06b6d4",
  },
  {
    num: 5,
    title: "Smart Job Matching",
    desc: "JOBRA finds matching job listings with compatibility scores based on your optimized resume. Apply directly to roles that fit.",
    tags: ["Job Matches", "Compatibility", "Apply Direct"],
    accent: "#f59e0b",
  },
  {
    num: 6,
    title: "AI Mock Interview",
    desc: "Practice with our AI interviewer — get role-specific questions, behavioral prep, and real-time scoring on content, communication, and delivery with instant feedback.",
    tags: ["AI Interviewer", "Real-Time Scoring", "Behavioral Prep", "STAR Method"],
    accent: "#f43f5e",
  },
  {
    num: 7,
    title: "Expert Mentorship",
    desc: "Connect with industry professionals for 1-on-1 career coaching, portfolio reviews, and personalized career guidance.",
    tags: ["1-on-1 Sessions", "Industry Pros", "Coaching"],
    accent: "#a855f7",
  },
];

/* ─── Mini UI mockups for right panel ─── */

function MockupUpload({ accent }: { accent: string }) {
  return (
    <div className="space-y-3">
      <div className="rounded-lg border-2 border-dashed p-6 flex flex-col items-center gap-2" style={{ borderColor: `${accent}40` }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${accent}18` }}>
          <IconUpload active />
        </div>
        <span className="text-xs text-muted-foreground">Drop your resume here</span>
        <span className="text-[10px] text-muted-foreground/50">PDF, DOCX up to 5MB</span>
      </div>
      <div className="flex gap-2">
        {["With JD", "With Role", "General"].map((m) => (
          <div key={m} className="flex-1 text-[10px] text-center py-1.5 rounded-md border" style={{ borderColor: `${accent}25`, color: accent }}>
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}

function MockupATS({ accent }: { accent: string }) {
  const scores = [
    { label: "Format", val: 92 },
    { label: "Skills", val: 78 },
    { label: "Keywords", val: 85 },
    { label: "Experience", val: 70 },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.5" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="97.4" strokeDashoffset="16.5" strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold" style={{ color: accent }}>83</span>
        </div>
        <div className="flex-1 space-y-1">
          {scores.map((s) => (
            <div key={s.label} className="flex items-center gap-2 text-[10px]">
              <span className="w-14 text-muted-foreground">{s.label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-border/50 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${s.val}%`, background: accent }} />
              </div>
              <span className="w-6 text-right font-medium" style={{ color: accent }}>{s.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MockupAI({ accent }: { accent: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${accent}20` }}>
          <IconAI active />
        </div>
        <span className="text-[11px] font-semibold" style={{ color: accent }}>AI Rewriting…</span>
        <div className="flex-1 h-1 rounded-full bg-border/50 overflow-hidden">
          <div className="h-full rounded-full animate-pulse" style={{ width: "72%", background: accent }} />
        </div>
      </div>
      {[
        { b: "Added action verbs", d: "\"Led\", \"Optimized\", \"Delivered\"" },
        { b: "Quantified impact", d: "\"Increased revenue by 35%\"" },
        { b: "ATS keywords", d: "+12 industry terms added" },
      ].map((item, i) => (
        <div key={i} className="flex items-start gap-2 text-[10px] py-1.5 px-2 rounded-md" style={{ background: `${accent}08` }}>
          <div className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: accent }} />
          <div>
            <span className="font-medium text-foreground/80">{item.b}</span>
            <span className="text-muted-foreground/60 ml-1">— {item.d}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function MockupTemplate({ accent }: { accent: string }) {
  return (
    <div className="flex gap-2">
      {[0.9, 0.6, 0.4].map((op, i) => (
        <div key={i} className="flex-1 rounded-md border p-2 space-y-1.5" style={{ borderColor: `${accent}${i === 0 ? "40" : "18"}`, opacity: op }}>
          <div className="h-2 rounded-full w-3/4" style={{ background: `${accent}30` }} />
          <div className="h-1 rounded-full w-full bg-border/40" />
          <div className="h-1 rounded-full w-5/6 bg-border/30" />
          <div className="h-1 rounded-full w-2/3 bg-border/20" />
          <div className="h-3 rounded-sm mt-1" style={{ background: `${accent}10` }} />
          <div className="h-1 rounded-full w-4/5 bg-border/30" />
          <div className="h-1 rounded-full w-3/5 bg-border/20" />
        </div>
      ))}
    </div>
  );
}

function MockupJob({ accent }: { accent: string }) {
  return (
    <div className="space-y-2">
      {[
        { role: "Senior Frontend Dev", co: "Google", match: 94 },
        { role: "React Engineer", co: "Stripe", match: 89 },
        { role: "Full Stack Dev", co: "Meta", match: 82 },
      ].map((j, i) => (
        <div key={i} className="flex items-center gap-3 p-2 rounded-lg border border-border/50 text-[10px]">
          <div className="w-7 h-7 rounded-md flex items-center justify-center text-[9px] font-bold" style={{ background: `${accent}15`, color: accent }}>
            {j.co[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-foreground/80 truncate">{j.role}</div>
            <div className="text-muted-foreground/50">{j.co}</div>
          </div>
          <div className="text-[11px] font-bold" style={{ color: accent }}>{j.match}%</div>
        </div>
      ))}
    </div>
  );
}

function MockupPrep({ accent }: { accent: string }) {
  return (
    <div className="space-y-2">
      {[
        "Tell me about a time you led a team…",
        "How do you handle tight deadlines?",
        "Walk me through a challenging project…",
      ].map((q, i) => (
        <div key={i} className="flex items-start gap-2 p-2 rounded-lg text-[10px]" style={{ background: `${accent}08` }}>
          <span className="font-bold shrink-0 mt-0.5" style={{ color: accent }}>Q{i + 1}</span>
          <span className="text-foreground/70">{q}</span>
        </div>
      ))}
      <div className="flex gap-1.5 mt-1">
        {["Behavioral", "Technical", "Situational"].map((t) => (
          <span key={t} className="text-[9px] px-2 py-0.5 rounded-full border" style={{ borderColor: `${accent}25`, color: `${accent}cc` }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function MockupInterview({ accent }: { accent: string }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 flex items-center justify-center" style={{ borderColor: `${accent}40` }}>
          <div className="w-5 h-5 rounded-full" style={{ background: `${accent}30` }} />
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#ef4444" }} />
            <span className="text-[10px] text-muted-foreground">Live AI Interview</span>
          </div>
          <div className="h-1 rounded-full bg-border/50 overflow-hidden">
            <div className="h-full w-3/5 rounded-full" style={{ background: accent }} />
          </div>
        </div>
      </div>
      <div className="text-[10px] p-2 rounded-md" style={{ background: `${accent}08` }}>
        <span className="font-medium" style={{ color: accent }}>Q:</span>
        <span className="text-foreground/70 ml-1">Tell me about a time you led a cross-functional team…</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Content", score: 88 },
          { label: "Delivery", score: 75 },
          { label: "Clarity", score: 92 },
        ].map((m) => (
          <div key={m.label} className="text-center p-1.5 rounded-md" style={{ background: `${accent}08` }}>
            <div className="text-[13px] font-bold" style={{ color: accent }}>{m.score}</div>
            <div className="text-[8px] text-muted-foreground/60">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockupMentor({ accent }: { accent: string }) {
  return (
    <div className="space-y-2">
      {[
        { name: "Sarah Chen", role: "Engineering Manager", co: "Google", rating: "4.9" },
        { name: "James Miller", role: "Senior Recruiter", co: "Meta", rating: "4.8" },
      ].map((m, i) => (
        <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg border border-border/40 text-[10px]">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: `${accent}15`, color: accent }}>
            {m.name.split(" ").map((w) => w[0]).join("")}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-foreground/80">{m.name}</div>
            <div className="text-muted-foreground/50">{m.role} · {m.co}</div>
          </div>
          <div className="text-[10px] font-medium" style={{ color: accent }}>★ {m.rating}</div>
        </div>
      ))}
      <div className="text-[9px] text-center text-muted-foreground/40 mt-1">Book a 1-on-1 session →</div>
    </div>
  );
}

const mockups = [MockupUpload, MockupATS, MockupAI, MockupTemplate, MockupJob, MockupInterview, MockupMentor];

/* ─── Step Card ─── */

function StepCard({
  step,
  idx,
  isActive,
  isPast,
  onClick,
}: {
  step: (typeof steps)[0];
  idx: number;
  isActive: boolean;
  isPast: boolean;
  onClick: () => void;
}) {
  const Icon = iconComponents[idx];

  return (
    <button onClick={onClick} className="w-full text-left group">
      <div className="flex gap-4">
        {/* Timeline connector */}
        <div className="flex flex-col items-center shrink-0">
          <div
            className="w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-500 border"
            style={{
              borderColor: isActive ? `${step.accent}50` : isPast ? `${step.accent}35` : "hsl(var(--border)/0.6)",
              background: isActive ? `${step.accent}12` : "transparent",
              boxShadow: isActive ? `0 0 20px ${step.accent}15` : "none",
            }}
          >
            <Icon active={isActive || isPast} />
          </div>
          {idx < steps.length - 1 && (
            <div className="w-[1.5px] flex-1 min-h-[12px] transition-colors duration-500" style={{ background: isPast ? `${step.accent}45` : "hsl(var(--border)/0.4)" }} />
          )}
        </div>

        {/* Content */}
        <div className={`pb-4 transition-all duration-400 ${isActive ? "pt-1" : "pt-2"}`}>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[9px] font-bold tracking-[0.15em] uppercase transition-colors duration-400" style={{ color: isActive ? step.accent : "hsl(var(--muted-foreground)/0.7)" }}>
              Step {step.num}
            </span>
          </div>
          <h3 className={`text-[13px] font-semibold leading-tight transition-colors duration-400 ${isActive ? "text-foreground" : isPast ? "text-foreground/70" : "text-foreground/60"}`}>
            {step.title}
          </h3>
          <div className={`overflow-hidden transition-all duration-500 ${isActive ? "max-h-28 opacity-100 mt-1.5" : "max-h-0 opacity-0"}`}>
            <p className="text-[11px] text-muted-foreground leading-relaxed">{step.desc}</p>
          </div>
        </div>
      </div>
    </button>
  );
}

/* ─── Right Panel ─── */

function DetailPanel({ activeStep }: { activeStep: number }) {
  const step = steps[activeStep];
  const Mockup = mockups[activeStep];
  const Icon = iconComponents[activeStep];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border/30">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center border" style={{ borderColor: `${step.accent}30`, background: `${step.accent}10` }}>
          <Icon active />
        </div>
        <div>
          <span className="text-[9px] font-bold tracking-[0.15em] uppercase" style={{ color: step.accent }}>
            Step {step.num} of 7
          </span>
          <h3 className="text-sm font-bold text-foreground leading-tight">{step.title}</h3>
        </div>
      </div>

      {/* Mockup */}
      <div className="flex-1 mb-4">
        <Mockup accent={step.accent} />
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {step.tags.map((tag, i) => (
          <span key={i} className="text-[9px] font-medium px-2 py-0.5 rounded-md border" style={{ borderColor: `${step.accent}20`, color: `${step.accent}bb`, background: `${step.accent}08` }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Progress */}
      <div className="flex items-center gap-1 mt-4 pt-3 border-t border-border/20">
        {steps.map((s, i) => (
          <div
            key={i}
            className="h-1 rounded-full transition-all duration-500 cursor-pointer"
            style={{
              flex: i === activeStep ? 3 : 1,
              background: i === activeStep ? s.accent : i < activeStep ? `${s.accent}40` : "hsl(var(--border)/0.3)",
            }}
          />
        ))}
      </div>

      {/* Next hint */}
      {activeStep < steps.length - 1 && (
        <div className="flex items-center gap-1.5 mt-3 text-[10px] text-muted-foreground/40">
          <span>Next → {steps[activeStep + 1].title}</span>
        </div>
      )}
    </div>
  );
}

/* ─── Main Section ─── */

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (!autoplay) return;
    timerRef.current = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => clearInterval(timerRef.current);
  }, [autoplay]);

  const handleClick = (idx: number) => {
    setAutoplay(false);
    setActiveStep(idx);
    clearInterval(timerRef.current);
    setTimeout(() => setAutoplay(true), 14000);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary/70 mb-3 block">
            How It Works
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight"
            style={{ fontFamily: "var(--font-abhaya)" }}
          >
            Your complete career{" "}
            <span className="bg-gradient-to-r from-primary via-purple-400 to-purple-300 bg-clip-text text-transparent">
              pipeline
            </span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            From resume upload to dream job — 7 steps, fully guided by AI.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-start">
          {/* Left: Timeline */}
          <div
            className="max-h-[560px] overflow-y-auto pr-2"
            style={{ scrollbarWidth: "thin", scrollbarColor: "hsl(var(--border)/0.3) transparent" }}
            onMouseEnter={() => setAutoplay(false)}
            onMouseLeave={() => setAutoplay(true)}
          >
            {steps.map((step, i) => (
              <StepCard
                key={i}
                step={step}
                idx={i}
                isActive={activeStep === i}
                isPast={i < activeStep}
                onClick={() => handleClick(i)}
              />
            ))}
          </div>

          {/* Right: Detail */}
          <div className="hidden lg:block rounded-xl bg-card/40 border border-border/40 p-6 backdrop-blur-sm sticky top-8">
            <DetailPanel activeStep={activeStep} />
          </div>
        </div>

        {/* Mobile: Compact dots */}
        <div className="lg:hidden mt-6 flex items-center justify-center gap-1.5">
          {steps.map((s, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className="w-2 h-2 rounded-full transition-all duration-400"
              style={{
                background: i === activeStep ? s.accent : i < activeStep ? `${s.accent}50` : "hsl(var(--border)/0.3)",
                transform: i === activeStep ? "scale(1.5)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
