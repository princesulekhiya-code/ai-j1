"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Upload, ArrowRight, FileSearch, FileText, Mic, Briefcase, CloudUpload, CheckCircle2, File, X } from "lucide-react";

function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-[#060712]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,100,200,0.1),transparent)]" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[1]" />
    </div>
  );
}


function AnimatedCounter({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let start = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(start);
        }, 30);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-xl font-bold text-foreground tabular-nums">{count.toLocaleString()}{suffix}</div>
      <div className="text-[10px] text-muted-foreground/60 mt-0.5 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function ResumeDropZone({ visible }: { visible: boolean }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploaded, setIsUploaded] = useState(false);

  const ACCEPTED = ".pdf,.doc,.docx";
  const MAX_SIZE = 10 * 1024 * 1024;

  const handleFile = useCallback((f: File) => {
    const ext = f.name.split(".").pop()?.toLowerCase() || "";
    if (!["pdf", "doc", "docx"].includes(ext)) return;
    if (f.size > MAX_SIZE) return;
    setFile(f);
    setUploadProgress(0);
    setIsUploaded(false);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      sessionStorage.setItem("pending_resume_name", f.name);
      sessionStorage.setItem("pending_resume_data", dataUrl);
    };
    reader.readAsDataURL(f);

    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 25 + 10;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setIsUploaded(true);
        setTimeout(() => router.push("/resume-analysis"), 1200);
      }
      setUploadProgress(Math.min(prog, 100));
    }, 200);
  }, [router]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const onFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const removeFile = useCallback(() => {
    setFile(null);
    setUploadProgress(0);
    setIsUploaded(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className={`transition-all duration-700 delay-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => !file && fileInputRef.current?.click()}
        className={`relative group cursor-pointer rounded-2xl border-2 border-dashed p-8 transition-all duration-300 backdrop-blur-sm min-w-[340px] ${
          isDragging
            ? "border-primary bg-primary/[0.08] shadow-[0_0_40px_rgba(152,168,246,0.15)] scale-[1.02]"
            : file
            ? "border-primary/30 bg-white/[0.03]"
            : "border-white/[0.08] bg-white/[0.02] hover:border-primary/30 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(152,168,246,0.08)]"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED}
          onChange={onFileSelect}
          className="hidden"
        />

        {!file ? (
          <div className="flex flex-col items-center text-center">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${
              isDragging
                ? "bg-primary/20 border border-primary/40 shadow-[0_0_20px_rgba(152,168,246,0.3)]"
                : "bg-white/[0.04] border border-white/[0.06] group-hover:bg-primary/10 group-hover:border-primary/30"
            }`}>
              <CloudUpload className={`w-7 h-7 transition-all duration-300 ${
                isDragging ? "text-primary scale-110" : "text-muted-foreground/60 group-hover:text-primary/80"
              }`} />
            </div>

            <p className="text-[14px] font-semibold text-foreground mb-1.5">
              {isDragging ? "Drop your resume here" : "Drag & drop your resume"}
            </p>
            <p className="text-[12px] text-muted-foreground/50 mb-4">
              or click to browse files
            </p>

            <div className="flex items-center gap-4 text-[10px] text-muted-foreground/40">
              <span className="flex items-center gap-1">
                <File className="w-3 h-3" /> PDF, DOC, DOCX
              </span>
              <span className="h-3 w-px bg-white/[0.06]" />
              <span>Max 10MB</span>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {["ATS Score", "AI Analysis", "Instant Results"].map((t, i) => (
                <div key={i} className="flex items-center gap-1 px-2 py-1 rounded-md bg-primary/[0.06] border border-primary/[0.1]">
                  <CheckCircle2 className="w-2.5 h-2.5 text-primary/60" />
                  <span className="text-[9px] font-medium text-primary/70">{t}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-foreground truncate">{file.name}</p>
                <p className="text-[11px] text-muted-foreground/50 mt-0.5">{formatSize(file.size)}</p>
              </div>
              {!isUploaded && (
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(); }}
                  className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center hover:bg-red-500/10 hover:border-red-500/20 transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-muted-foreground hover:text-red-400" />
                </button>
              )}
            </div>

            <div className="space-y-2">
              <div className="h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isUploaded
                      ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]"
                      : "bg-gradient-to-r from-primary to-purple-400 shadow-[0_0_8px_rgba(152,168,246,0.2)]"
                  }`}
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-medium ${isUploaded ? "text-green-400" : "text-primary/70"}`}>
                  {isUploaded ? "Ready! Redirecting..." : `Analyzing ${Math.round(uploadProgress)}%`}
                </span>
                {isUploaded && <CheckCircle2 className="w-4 h-4 text-green-400" />}
              </div>
            </div>

            {isUploaded && (
              <div className="grid grid-cols-3 gap-2 pt-1">
                {["ATS Score", "Keywords", "Format"].map((label, i) => (
                  <div key={i} className="rounded-lg bg-green-500/[0.06] border border-green-500/[0.12] py-2 text-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400 mx-auto mb-1" />
                    <span className="text-[9px] text-green-300/80 font-medium">{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {isDragging && (
          <div className="absolute inset-0 rounded-2xl border-2 border-primary/40 bg-primary/[0.04] pointer-events-none animate-pulse" />
        )}
      </div>

      <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-muted-foreground/30">
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> 256-bit encrypted</span>
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Auto-deleted in 24h</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex-1 flex items-center px-6 md:px-12 pt-20 pb-10">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
                <div className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_rgba(152,168,246,0.6)] animate-pulse" />
                  <span className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-primary/80">AI Career Platform</span>
              </div>

                <h1
                  className={`text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-foreground leading-[1.08] mb-5 tracking-tight transition-all duration-700 delay-150 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  style={{ fontFamily: "var(--font-abhaya)" }}
                >
                  Scan. Optimize.
                <br />
                  <span className="bg-gradient-to-r from-primary via-purple-400 to-purple-300 bg-clip-text text-transparent">Land Your Dream Job.</span>
              </h1>

                <p className={`text-[14px] text-muted-foreground/80 leading-[1.8] mb-8 max-w-[28rem] transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  Upload your resume and let AI analyze your ATS score, rebuild it for maximum impact, prepare you for interviews, and match you with the perfect job — all in one platform.
                </p>

                <div className={`flex flex-wrap items-center gap-3 mb-8 transition-all duration-700 delay-[400ms] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <Link
                  href="/resume-analysis"
                    className="group relative inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-primary text-primary-foreground text-[13px] font-bold shadow-[0_0_20px_rgba(152,168,246,0.15)] hover:shadow-[0_0_35px_rgba(152,168,246,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <Upload className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Upload Resume</span>
                    <ArrowRight className="w-3.5 h-3.5 relative z-10 opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                </Link>
                <Link
                  href="/dashboard"
                    className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-white/[0.08] text-muted-foreground text-[13px] font-medium hover:bg-white/[0.03] hover:border-white/[0.12] hover:text-foreground transition-all duration-300"
                >
                  Explore Platform
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </div>

                <div className={`flex flex-wrap gap-3 mb-6 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  {[
                    { icon: FileSearch, text: "ATS Analysis" },
                    { icon: FileText, text: "Resume Rebuild" },
                    { icon: Mic, text: "AI Interview" },
                    { icon: Briefcase, text: "Job Matching" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                      <item.icon className="w-3 h-3 text-primary/70" />
                      <span className="text-[10px] font-medium text-muted-foreground/70">{item.text}</span>
                    </div>
                  ))}
        </div>

                <div className={`flex items-center gap-4 transition-all duration-700 delay-[600ms] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  <div className="flex -space-x-1.5">
                    {[0,1,2,3,4].map(i => (
                      <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 border-2 border-[#060712] flex items-center justify-center text-[9px] font-bold text-purple-200">
                        {["P","A","R","S","M"][i]}
                      </div>
                    ))}
                    </div>
                  <p className="text-[12px] text-muted-foreground/60">
                    <span className="text-foreground/90 font-semibold">12K+</span> professionals
                  </p>
                  <div className="h-4 w-px bg-white/[0.06]" />
                  <span className="text-[12px] text-muted-foreground/60"><span className="text-foreground/90 font-semibold">4.9</span> rating</span>
                </div>
              </div>

              <ResumeDropZone visible={visible} />
            </div>

            {/* Bottom Stats */}
            <div className={`mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 transition-all duration-700 delay-[900ms] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              {[
                { value: 12000, suffix: "+", label: "Resumes Analyzed" },
                { value: 99, suffix: "%", label: "ATS Accuracy" },
                { value: 47, suffix: "+", label: "Job Categories" },
                { value: 500, suffix: "+", label: "Companies" },
              ].map((stat, i) => (
                <div key={i} className="rounded-xl bg-white/[0.02] border border-white/[0.04] px-4 py-3.5 backdrop-blur-sm">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} label={stat.label} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
