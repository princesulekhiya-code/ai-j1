"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Upload, ArrowRight, CloudUpload, Shield, Zap, Building2, MessageSquare } from "lucide-react";

const SPLINE_URL = "https://my.spline.design/theeternalarc-vdnS4XrB4dblQzOqfz51Wt8V-vsV/";

export function HeroSection() {
  const [loadSpline, setLoadSpline] = useState(false);
  const [splineReady, setSplineReady] = useState(false);

  useEffect(() => {
    const start = () => setLoadSpline(true);
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(start, { timeout: 4000 });
      return () => cancelIdleCallback(id);
    }
    const timer = setTimeout(start, 3000);
    return () => clearTimeout(timer);
  }, []);

  const onIframeLoad = useCallback(() => setSplineReady(true), []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0 bg-black">
        {loadSpline && (
          <iframe
            src={SPLINE_URL}
            className={`w-full h-full border-0 transition-opacity duration-[2s] ease-in ${splineReady ? "opacity-100" : "opacity-0"}`}
            style={{ pointerEvents: "none", transform: "translateZ(0)" }}
            sandbox="allow-scripts allow-same-origin"
            title="Spline 3D Background"
            onLoad={onIframeLoad}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-black z-[1]" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex-1 flex items-center px-6 md:px-12 pt-24 pb-10">
          <div className="container mx-auto max-w-6xl">
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-gold-500/[0.08] border border-gold-300/20 mb-10 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-gold-300 shadow-[0_0_8px_rgba(212,175,55,0.6)] animate-pulse" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-300/90">
                  Next-Gen Career OS
                </span>
              </div>

              {/* Title */}
              <h1 className="font-[family-name:var(--font-abhaya-libre)] text-5xl md:text-6xl lg:text-[4.5rem] font-extrabold text-white leading-[1.05] mb-3 tracking-tight drop-shadow-[0_2px_30px_rgba(255,255,255,0.06)]">
                JOBRA — AI Career
                <br />
                <span className="text-gold-300 drop-shadow-[0_0_20px_rgba(212,175,55,0.25)]">
                  Intelligence.
                </span>
              </h1>

              {/* Accent line with glow */}
              <div className="w-20 h-[2px] bg-gradient-to-r from-gold-300 via-gold-500/40 to-transparent mb-8 shadow-[0_0_12px_rgba(212,175,55,0.3)]" />

              {/* Description */}
              <p className="text-[15px] md:text-base text-zinc-400 leading-[1.75] mb-10 max-w-[28rem]">
                Unlock the hidden patterns of hiring algorithms. Our neural engine
                analyzes, optimizes, and matches your profile with{" "}
                <span className="text-white font-medium">99.2% precision</span>.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-14">
                <Link
                  href="/resume-analysis"
                  className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-white text-zinc-900 text-sm font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  <Upload className="w-4 h-4" />
                  Upload Resume
                  <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl border border-gold-600/50 text-zinc-300 text-sm font-medium backdrop-blur-sm hover:bg-white/[0.05] hover:border-gold-500 hover:text-white transition-all duration-200"
                >
                  Explore Platform
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-1.5">
                  {[
                    "from-zinc-600 to-zinc-700",
                    "from-zinc-500 to-zinc-600",
                    "from-zinc-600 to-zinc-700",
                    "from-zinc-500 to-zinc-600",
                    "from-zinc-600 to-zinc-700",
                  ].map((gradient, i) => (
                    <div
                      key={i}
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${gradient} border border-zinc-500/20 flex items-center justify-center text-[9px] font-semibold text-zinc-300 shadow-sm`}
                    >
                      {["P", "A", "R", "S", "M"][i]}
                    </div>
                  ))}
                </div>
                <div className="h-4 w-[1px] bg-zinc-700/60" />
                <p className="text-[13px] text-zinc-500">
                  <span className="text-white font-semibold">12,000+</span>{" "}
                  professionals this week
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Process Flow — pinned to bottom */}
        <div className="px-6 pb-8">
          <div className="max-w-2xl mx-auto relative rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.4)]">
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-xl" />
            <div className="absolute inset-[0] rounded-2xl border border-white/[0.08]" />
            <div className="relative z-10 px-10 py-6">
              <div className="relative">
                <div className="absolute top-[20px] left-[40px] right-[40px] h-[1px] bg-gradient-to-r from-transparent via-zinc-500/30 to-transparent" />
                <div className="relative z-10 flex items-start justify-between">
                  {[
                    { icon: CloudUpload, label: "UPLOAD", num: "01" },
                    { icon: Shield, label: "ATS SCAN", num: "02" },
                    { icon: Zap, label: "OPTIMIZE", num: "03" },
                    { icon: Building2, label: "JOB MATCH", num: "04" },
                    { icon: MessageSquare, label: "INTERVIEW", num: "05" },
                  ].map((step, index) => (
                    <div key={index} className="flex flex-col items-center gap-3 group cursor-default">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-zinc-800/60 border border-zinc-600/30 flex items-center justify-center group-hover:border-gold-300/40 group-hover:shadow-[0_0_16px_rgba(212,175,55,0.15)] transition-all duration-300">
                          <step.icon className="w-4 h-4 text-zinc-400 group-hover:text-gold-300 transition-colors duration-300" />
                        </div>
                        <span className="absolute -top-1 -right-1 text-[7px] font-mono text-zinc-600 group-hover:text-gold-500/70 transition-colors duration-300">
                          {step.num}
                        </span>
                      </div>
                      <span className="text-[9px] font-semibold tracking-[0.15em] text-zinc-500 uppercase group-hover:text-zinc-200 transition-colors duration-300">
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
