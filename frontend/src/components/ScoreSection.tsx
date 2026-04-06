"use client";

import { useRouter } from "next/navigation";
import { Upload, CheckCircle, Zap, FileText, Shield, Clock, BarChart3 } from "lucide-react";
import { useState, useRef } from "react";

const STEPS = [
  { num: 1, label: "Upload", desc: "Drop your resume" },
  { num: 2, label: "Analyze", desc: "AI scans your file" },
  { num: 3, label: "Optimize", desc: "Get actionable tips" },
];

export function ScoreSection() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentStep = file ? 1 : 0;

  const handleFile = (f: File) => {
    const ext = f.name.toLowerCase();
    if (!ext.endsWith(".pdf") && !ext.endsWith(".docx") && !ext.endsWith(".doc")) {
      setError("Only PDF or DOCX files are accepted");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError("File size must not exceed 5MB");
      return;
    }
    setError(null);
    setFile(f);
  };

  const handleGoToAnalysis = () => {
    if (!file) return;
    sessionStorage.setItem("pending_resume_name", file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      sessionStorage.setItem("pending_resume_data", base64);
      router.push("/resume-analysis");
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="py-24 px-6 cosmic-bg grid-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[680px] mx-auto relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 mb-5">
            <Zap className="w-3 h-3 text-primary" />
            <span className="text-[11px] font-medium tracking-[1.5px] uppercase text-primary">AI-Powered Analysis</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-3" style={{ fontFamily: "var(--font-abhaya)" }}>
            Ready to see your score?
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">Upload your current resume and get an instant ATS compatibility report powered by AI.</p>
        </div>

        <div className="flex items-center justify-center gap-0 mb-10">
          {STEPS.map((step, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                  i <= currentStep
                    ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(152,168,246,0.3)]"
                    : "bg-secondary text-muted-foreground border border-border"
                }`}>
                  {i < currentStep ? <CheckCircle className="w-4 h-4" /> : step.num}
                </div>
                <span className={`text-[10px] font-semibold transition-colors duration-300 ${i <= currentStep ? "text-primary" : "text-muted-foreground/50"}`}>
                  {step.label}
                </span>
                <span className="text-[9px] text-muted-foreground/40 hidden sm:block">{step.desc}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="w-16 sm:w-24 h-[2px] mx-2 mb-8 rounded-full overflow-hidden bg-secondary">
                  <div className={`h-full bg-primary rounded-full transition-all duration-700 ${i < currentStep ? "w-full" : "w-0"}`} />
                </div>
              )}
            </div>
          ))}
        </div>

        <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />

        <div className="glow-border mb-6">
          <div
            className={`relative rounded-2xl p-10 cursor-pointer text-center transition-all duration-400 ${
              isDragging ? "bg-primary/10 scale-[1.01]" : file ? "bg-primary/5" : "bg-card/50 hover:bg-card/70"
            }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
          onClick={() => { if (!file) fileInputRef.current?.click(); }}
        >
          {file ? (
              <div className="animate-in fade-in duration-500">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(152,168,246,0.15)]">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <p className="text-lg font-semibold text-foreground mb-1">Upload Complete!</p>
                <p className="text-xs text-muted-foreground mb-3">Your resume is ready for analysis</p>
                <div className="inline-flex items-center gap-2.5 bg-secondary/80 rounded-lg px-5 py-2.5 border border-border/50">
                  <FileText className="w-4 h-4 text-primary" />
                  <span className="text-sm text-foreground font-medium">{file.name}</span>
                  <button className="text-muted-foreground hover:text-destructive ml-2 text-xs transition-colors p-0.5 rounded hover:bg-destructive/10" onClick={(e) => { e.stopPropagation(); setFile(null); setError(null); }}>✕</button>
              </div>
              </div>
          ) : (
            <>
                <div className={`w-16 h-16 rounded-2xl border-2 border-dashed flex items-center justify-center mx-auto mb-5 transition-all duration-400 ${
                  isDragging ? "border-primary bg-primary/15 scale-110" : "border-border bg-secondary/50"
                }`}>
                  <Upload className={`w-7 h-7 transition-all duration-300 ${isDragging ? "text-primary -translate-y-1" : "text-muted-foreground"}`} />
              </div>
                <p className="text-lg font-semibold text-foreground mb-1.5">
                  {isDragging ? "Drop your resume here" : "Drop your resume or click to browse"}
              </p>
                <p className="text-sm text-muted-foreground/60">Supports PDF, DOCX up to 5MB</p>
            </>
          )}
          </div>
        </div>

        {error && (
          <div className="text-center mb-4 px-4 py-2.5 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm animate-in fade-in slide-in-from-top-2 duration-300">
            {error}
          </div>
        )}

        <div className="text-center">
          <button
            onClick={file ? handleGoToAnalysis : () => fileInputRef.current?.click()}
            className={`group relative inline-flex items-center justify-center gap-2 px-12 py-3.5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 overflow-hidden ${
              file
                ? "bg-primary text-primary-foreground shadow-[0_0_25px_rgba(152,168,246,0.3)] hover:shadow-[0_0_40px_rgba(152,168,246,0.4)] hover:scale-[1.02]"
                : "bg-foreground text-background hover:bg-foreground/90"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative z-10">{file ? "Start Analysis →" : "Upload Resume"}</span>
          </button>
          {!file && <p className="text-[11px] text-muted-foreground/40 mt-3">No sign-up required</p>}
        </div>

        <div className="flex items-center justify-center gap-8 mt-12">
          {[
            { icon: BarChart3, text: "ATS Compatible" },
            { icon: Shield, text: "256-bit Encrypted" },
            { icon: Clock, text: "Auto-deleted in 24h" },
          ].map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-center gap-2 text-[11px] text-muted-foreground/50">
              <Icon className="w-3.5 h-3.5" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
