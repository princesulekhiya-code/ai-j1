"use client";

import Link from "next/link";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 px-6 cosmic-bg grid-bg relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[200px] h-[200px] bg-purple-600/5 rounded-full blur-[80px] pointer-events-none" style={{ animation: "glowFloat 6s ease-in-out infinite" }} />
      <div className="absolute bottom-1/4 right-1/4 w-[200px] h-[200px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" style={{ animation: "glowFloat 8s ease-in-out infinite reverse" }} />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="glow-border">
          <div className="rounded-2xl bg-card/80 backdrop-blur-xl p-12 md:p-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-3 h-3 text-primary" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Start Free Today</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-5" style={{ fontFamily: "var(--font-abhaya)" }}>
              Ready to Engineer Your
              <br />
              <span className="bg-gradient-to-r from-primary via-purple-400 to-purple-300 bg-clip-text text-transparent">Next Career Move?</span>
        </h2>

            <p className="text-sm md:text-base text-muted-foreground max-w-[500px] mx-auto mb-10 leading-relaxed">
              Stop guessing and start performing. Upload your resume today and let JOBRA&apos;s AI Intelligence optimize your career trajectory.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
              <Link href="/resume-analysis" className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-[0_0_25px_rgba(152,168,246,0.25)] hover:shadow-[0_0_40px_rgba(152,168,246,0.4)] hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative z-10">Analyze My Resume Now</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
              <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-transparent text-foreground text-sm font-semibold border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300">
            View Demo
          </Link>
        </div>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-8 border-t border-border/30">
              {[
                { value: "12K+", label: "Resumes Analyzed" },
                { value: "99%", label: "ATS Accuracy" },
                { value: "Free", label: "No Credit Card" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-lg font-bold text-foreground">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground/60 uppercase tracking-wider mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-6 flex-wrap mt-8">
          {["Fortune 500 Ready", "NVIDIA AI Labs", "ISO Certified"].map((text, i) => (
            <div key={i} className="flex items-center gap-1.5 text-[11px] text-muted-foreground/40">
              <CheckCircle className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wider">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
