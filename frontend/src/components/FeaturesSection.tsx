"use client";

import { Scan, TrendingUp, Briefcase, Target, FileText, BarChart3, ArrowRight } from "lucide-react";
import { useState } from "react";

const features = [
  { icon: Scan, title: "Resume Scan", description: "Upload your resume and our AI will parse through, identifying key qualifications and providing insights.", num: "01", visual: "scan", span: "" },
  { icon: TrendingUp, title: "Career Trajectory", description: "Get tailored career suggestions based on current skills and industry trends.", num: "02", visual: "trajectory", span: "" },
  { icon: Target, title: "Smart Matching", description: "Understand where your career could lead, get pathways curated from market data.", num: "03", visual: "matching", span: "" },
  { icon: Briefcase, title: "Job Compatibility", description: "Match your skills with job listings, see compatibility scores for various roles.", num: "04", visual: "compatibility", span: "" },
  { icon: FileText, title: "Resume Builder", description: "Build a compelling resume. Let our AI help you craft impactful professional documents.", num: "05", visual: "builder", span: "" },
  { icon: BarChart3, title: "Industry Analytics", description: "Stay informed about industry trends, explore which sectors are hiring and growing.", num: "06", visual: "analytics", span: "" },
];

function MiniVisual({ type, isActive }: { type: string; isActive: boolean }) {
  const activeColor = "hsl(var(--primary))";
  const dimColor = "hsl(var(--primary) / 0.2)";
  const midColor = "hsl(var(--primary) / 0.4)";

  if (type === "scan") {
    return (
      <div className="relative w-full h-32 mt-4 overflow-hidden rounded-xl bg-secondary/50 border border-border/50 p-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-2.5 rounded-full mb-2 transition-all duration-700" style={{ width: isActive ? `${90 - i * 12}%` : `${60 - i * 8}%`, backgroundColor: isActive ? (i < 2 ? activeColor : midColor) : dimColor, transitionDelay: `${i * 80}ms` }} />
        ))}
        <div className="absolute right-4 top-4 bottom-4 w-[2px] rounded-full transition-all duration-700" style={{ backgroundColor: isActive ? activeColor : "transparent", boxShadow: isActive ? `0 0 12px ${activeColor}` : "none" }} />
      </div>
    );
  }

  if (type === "trajectory") {
    return (
      <div className="flex items-end gap-1.5 h-16 mt-4">
        {[35, 50, 40, 65, 55, 80, 70, 90].map((h, i) => (
          <div key={i} className="flex-1 rounded-t transition-all duration-500" style={{ height: isActive ? `${h}%` : `${h * 0.5}%`, backgroundColor: isActive ? (i >= 5 ? activeColor : midColor) : dimColor, transitionDelay: `${i * 60}ms` }} />
        ))}
      </div>
    );
  }

  if (type === "matching") {
    return (
      <div className="relative flex items-center justify-center h-16 mt-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="absolute rounded-full border-2 transition-all duration-700" style={{ width: `${(i + 1) * 28}px`, height: `${(i + 1) * 28}px`, borderColor: isActive ? activeColor : dimColor, opacity: isActive ? 1 - i * 0.2 : 0.3, transitionDelay: `${i * 100}ms` }} />
        ))}
        <div className="w-3 h-3 rounded-full transition-all duration-500" style={{ backgroundColor: isActive ? activeColor : dimColor }} />
      </div>
    );
  }

  if (type === "compatibility") {
    return (
      <div className="flex gap-2 mt-4">
        {[92, 78, 65].map((score, i) => (
          <div key={i} className="flex-1 text-center">
            <div className="text-xs font-bold mb-1 transition-all duration-500" style={{ color: isActive ? activeColor : "hsl(var(--muted-foreground))", transitionDelay: `${i * 100}ms` }}>
              {isActive ? `${score}%` : "—"}
            </div>
            <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: isActive ? `${score}%` : "0%", backgroundColor: score > 80 ? activeColor : midColor, transitionDelay: `${i * 150}ms` }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "builder") {
    return (
      <div className="mt-4 space-y-2">
        {["Header", "Experience", "Skills"].map((label, i) => (
          <div key={i} className="flex items-center gap-2 text-[10px] transition-all duration-500" style={{ opacity: isActive ? 1 : 0.3, transform: isActive ? "translateX(0)" : "translateX(-8px)", transitionDelay: `${i * 100}ms` }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: isActive ? activeColor : dimColor }} />
            <span style={{ color: isActive ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))" }}>{label}</span>
            <div className="flex-1 h-px" style={{ backgroundColor: dimColor }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2 h-14 mt-4">
      {[{ h: 45, label: "Tech" }, { h: 70, label: "Health" }, { h: 55, label: "Finance" }, { h: 85, label: "AI/ML" }, { h: 40, label: "Retail" }].map((bar, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full rounded-t transition-all duration-600" style={{ height: isActive ? `${bar.h}%` : "20%", backgroundColor: isActive ? (bar.h > 60 ? activeColor : midColor) : dimColor, transitionDelay: `${i * 80}ms` }} />
          <span className="text-[8px] transition-all duration-500" style={{ color: isActive ? "hsl(var(--muted-foreground))" : "transparent", transitionDelay: `${i * 80}ms` }}>{bar.label}</span>
        </div>
      ))}
    </div>
  );
}

export function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 cosmic-bg grid-bg relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Powerful Tools</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight" style={{ fontFamily: "var(--font-abhaya)" }}>
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-primary via-purple-400 to-purple-300 bg-clip-text text-transparent">land your dream job</span>
          </h2>
          <p className="text-[15px] text-muted-foreground leading-relaxed max-w-lg mx-auto">
            Six powerful AI tools working together to analyze, optimize, and position your career for success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => {
            const isActive = activeIndex === index;
            return (
            <div
              key={index}
                className={`group cursor-pointer ${feature.span}`}
                onClick={() => setActiveIndex(isActive ? null : index)}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div className={`relative rounded-2xl p-6 transition-all duration-500 h-full border ${
                  isActive
                    ? "bg-card border-primary/30 shadow-[0_0_40px_hsl(var(--primary)/0.1)] -translate-y-1"
                    : "bg-card/50 border-border/50 hover:border-border hover:bg-card/80"
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
                        isActive ? "bg-primary/20 border border-primary/40 shadow-[0_0_12px_rgba(152,168,246,0.2)]" : "bg-secondary border border-border"
                      }`}>
                        <feature.icon className={`w-[18px] h-[18px] transition-all duration-500 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                      </div>
                      <div>
                        <h3 className={`text-sm font-semibold transition-colors duration-500 ${isActive ? "text-primary" : "text-foreground"}`}>{feature.title}</h3>
                        <span className="text-[9px] text-muted-foreground/40 font-mono">{feature.num}</span>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition-all duration-500 mt-1 ${isActive ? "opacity-100 translate-x-0 text-primary" : "opacity-0 -translate-x-2 text-muted-foreground"}`} />
                  </div>
                  <p className={`text-[12.5px] leading-relaxed transition-colors duration-500 ${isActive ? "text-muted-foreground" : "text-muted-foreground/60"}`}>{feature.description}</p>
                  <MiniVisual type={feature.visual} isActive={isActive} />
                  {isActive && <div className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />}
              </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
