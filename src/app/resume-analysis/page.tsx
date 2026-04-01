"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import {
  FileText, CheckCircle, Search, Briefcase, Upload,
  BarChart3, Target, Sparkles, AlertCircle, Loader2, ChevronDown, X,
} from "lucide-react";
import { analyzeGeneral, analyzeWithRole, analyzeWithJD, fetchRoles, type RoleItem } from "@/lib/api";

export default function ResumeAnalysisPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedType, setSelectedType] = useState("general");

  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [roleSearch, setRoleSearch] = useState("");
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const roleDropdownRef = useRef<HTMLDivElement>(null);
  const [jdText, setJdText] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    fetchRoles()
      .then((data) => setRoles([...data.roles].sort((a, b) => a.title.localeCompare(b.title))))
      .catch(() => {});

    const pendingName = sessionStorage.getItem("pending_resume_name");
    const pendingData = sessionStorage.getItem("pending_resume_data");
    if (pendingName && pendingData) {
      fetch(pendingData)
        .then((res) => res.blob())
        .then((blob) => {
          const restored = new File([blob], pendingName, { type: blob.type });
          setFile(restored);
          sessionStorage.removeItem("pending_resume_name");
          sessionStorage.removeItem("pending_resume_data");
        })
        .catch(() => {});
    }
  }, []);

  const handleFile = (f: File) => {
    const ext = f.name.toLowerCase();
    if (!ext.endsWith(".pdf") && !ext.endsWith(".docx") && !ext.endsWith(".doc")) {
      setError("Only PDF or DOCX files are accepted");
      return;
    }
    setError(null);
    setFile(f);
  };

  const handleAnalyze = async () => {
    if (!file) { setError("Please upload a resume first"); return; }
    if (selectedType === "role" && selectedRoleId === null) { setError("Please select a job role"); return; }
    if (selectedType === "jd" && !jdText.trim()) { setError("Please paste a job description"); return; }

    setLoading(true);
    setError(null);
    try {
      let result;
      if (selectedType === "general") {
        result = await analyzeGeneral(file);
      } else if (selectedType === "role") {
        result = await analyzeWithRole(file, selectedRoleId!);
      } else {
        result = await analyzeWithJD(file, jdText);
      }
      sessionStorage.setItem("ats_analysis", JSON.stringify(result));
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please check if the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <main className="pt-28 pb-20 px-6">
        <div className="max-w-[580px] mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-gold-500/[0.08] border border-gold-300/20 backdrop-blur-md mb-8">
              <Sparkles className="w-3.5 h-3.5 text-gold-300" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-300/90">
                AI-Powered Analysis
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-abhaya-libre)] text-4xl md:text-5xl font-extrabold text-white leading-[1.1] mb-4 tracking-tight">
              Optimize Your Resume for
              <br />
              <span className="text-gold-300">Success.</span>
            </h1>
            <p className="text-[15px] text-zinc-500 max-w-md mx-auto leading-relaxed">
              Upload your resume and let our AI analyze your compatibility with modern ATS systems and specific job roles.
            </p>
          </div>

          {/* Step 1 - Upload */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-gold-500/20 border border-gold-300/30 flex items-center justify-center">
                <span className="text-[10px] font-bold text-gold-300">1</span>
              </div>
              <span className="text-sm font-semibold text-white">Upload Resume</span>
            </div>

            <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
            />

            <div
              className={`relative rounded-2xl p-10 cursor-pointer text-center transition-all duration-300 border-2 border-dashed ${
                isDragging
                  ? "border-gold-300 bg-gold-500/[0.05]"
                  : file
                  ? "border-gold-500/30 bg-gold-500/[0.03]"
                  : "border-zinc-700/50 hover:border-zinc-600 hover:bg-white/[0.02]"
              }`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
              onClick={() => { if (!file) fileInputRef.current?.click(); }}
            >
              {file ? (
                <>
                  <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-300/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-7 h-7 text-gold-300" />
                  </div>
                  <p className="text-[15px] font-semibold text-white mb-3">Upload Complete!</p>
                  <div className="inline-flex items-center gap-2 bg-zinc-800/80 border border-zinc-700/40 rounded-lg px-4 py-2">
                    <FileText className="w-4 h-4 text-gold-300" />
                    <span className="text-[13px] text-zinc-300">{file.name}</span>
                    <button
                      className="text-zinc-500 hover:text-white ml-2 transition-colors"
                      onClick={(e) => { e.stopPropagation(); setFile(null); setError(null); }}
                    >
                      ✕
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className={`w-14 h-14 rounded-full border flex items-center justify-center mx-auto mb-5 transition-all duration-300 ${
                    isDragging ? "border-gold-300 bg-gold-500/10" : "border-zinc-700/50 bg-zinc-800/50"
                  }`}>
                    <Upload className={`w-5 h-5 transition-colors duration-300 ${isDragging ? "text-gold-300" : "text-zinc-400"}`} />
                  </div>
                  <p className="text-[15px] font-semibold text-white mb-1">Click to upload or drag and drop</p>
                  <p className="text-[13px] text-zinc-600">PDF, DOC, DOCX (max 5MB)</p>
                </>
              )}
            </div>
          </div>

          {/* Step 2 - Analysis Type */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-gold-500/20 border border-gold-300/30 flex items-center justify-center">
                <span className="text-[10px] font-bold text-gold-300">2</span>
              </div>
              <span className="text-sm font-semibold text-white">Choose Analysis Type</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "general", icon: FileText, title: "General ATS", desc: "Standard scan for keyword density and formatting errors." },
                { id: "role", icon: Briefcase, title: "With Role", desc: "Analyze compatibility for a specific target job title." },
                { id: "jd", icon: Search, title: "With JD", desc: "Deep-dive match against a specific job description." },
              ].map((type) => {
                const isActive = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    className={`text-left p-4 rounded-xl transition-all duration-300 border-2 ${
                      isActive
                        ? "border-gold-500/40 bg-gold-500/[0.06] shadow-[0_0_20px_rgba(212,175,55,0.06)]"
                        : "border-zinc-800/60 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-800/40"
                    }`}
                    onClick={() => setSelectedType(type.id)}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 ${
                      isActive ? "bg-gold-500/15 border border-gold-300/20" : "bg-zinc-800 border border-zinc-700/40"
                    }`}>
                      <type.icon className={`w-4 h-4 transition-colors duration-300 ${isActive ? "text-gold-300" : "text-zinc-500"}`} />
                    </div>
                    <p className={`text-[13px] font-bold mb-1 transition-colors duration-300 ${isActive ? "text-gold-50" : "text-white"}`}>
                      {type.title}
                    </p>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">{type.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Role Selector — Searchable */}
          {selectedType === "role" && (
            <div className="mb-6" ref={roleDropdownRef}>
              <label className="text-[12px] font-semibold text-zinc-400 mb-2 block tracking-wide uppercase">
                Select Job Role
              </label>
              <div className="relative">
                <div
                  className={`flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-zinc-900/60 border text-[13px] cursor-pointer transition-colors ${
                    roleDropdownOpen ? "border-gold-500/40" : "border-zinc-700/40"
                  }`}
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                >
                  <Search className="w-4 h-4 text-zinc-500 shrink-0" />
                  {roleDropdownOpen ? (
                    <input
                      autoFocus
                      value={roleSearch}
                      onChange={(e) => setRoleSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      placeholder="Search roles..."
                      className="flex-1 bg-transparent text-white outline-none placeholder:text-zinc-600 text-[13px]"
                    />
                  ) : (
                    <span className={selectedRoleId !== null ? "text-white flex-1" : "text-zinc-500 flex-1"}>
                      {selectedRoleId !== null
                        ? roles.find((r) => r.id === selectedRoleId)?.title ?? "Select role"
                        : "Search & select a role..."}
                    </span>
                  )}
                  {selectedRoleId !== null && !roleDropdownOpen ? (
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedRoleId(null); setRoleSearch(""); }}
                      className="text-zinc-500 hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <ChevronDown className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${roleDropdownOpen ? "rotate-180" : ""}`} />
                  )}
                </div>

                {roleDropdownOpen && (
                  <div className="absolute z-50 top-full left-0 right-0 mt-2 max-h-64 overflow-y-auto rounded-xl bg-zinc-900 border border-zinc-700/40 shadow-[0_8px_30px_rgba(0,0,0,0.5)] custom-scrollbar">
                    {roles
                      .filter((r) => r.title.toLowerCase().includes(roleSearch.toLowerCase()))
                      .map((r) => (
                        <button
                          key={r.id}
                          className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors ${
                            selectedRoleId === r.id
                              ? "bg-gold-500/10 text-gold-300"
                              : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                          }`}
                          onClick={() => {
                            setSelectedRoleId(r.id);
                            setRoleSearch("");
                            setRoleDropdownOpen(false);
                          }}
                        >
                          {r.title}
                        </button>
                      ))}
                    {roles.filter((r) => r.title.toLowerCase().includes(roleSearch.toLowerCase())).length === 0 && (
                      <div className="px-4 py-6 text-center text-[13px] text-zinc-600">
                        No roles found for &ldquo;{roleSearch}&rdquo;
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* JD Text Area */}
          {selectedType === "jd" && (
            <div className="mb-6">
              <label className="text-[12px] font-semibold text-zinc-400 mb-2 block tracking-wide uppercase">
                Paste Job Description
              </label>
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                rows={6}
                placeholder="Paste the job description here..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-700/40 text-white text-[13px] outline-none resize-y leading-relaxed placeholder:text-zinc-600 focus:border-gold-500/40 transition-colors"
              />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/[0.08] border border-red-500/20 text-red-400 text-[13px] text-center flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent mb-7" />

          {/* Analyze Button */}
          <div className="text-center mb-4">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className={`inline-flex items-center gap-2.5 px-12 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                loading
                  ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                  : "bg-white text-zinc-900 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-[0.98]"
              }`}
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? "Analyzing..." : "Analyze Resume"}
            </button>
          </div>

          <p className="text-center text-[12px] text-zinc-600 flex items-center justify-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            Login required to save progress and access historical scans.
          </p>
        </div>

        {/* Bottom Features */}
        <div className="max-w-3xl mx-auto mt-20">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Search, title: "Keyword Analysis", desc: "Find missing industry terms and professional buzzwords." },
              { icon: BarChart3, title: "ATS Compatibility", desc: "Verify if your resume format is readable by top systems." },
              { icon: Target, title: "Role Matching", desc: "Score your experience against specific market demands." },
              { icon: Sparkles, title: "Smart Suggestions", desc: "AI-driven bullet point improvements and formatting tips." },
            ].map((f, i) => (
              <div key={i} className="text-center group">
                <div className="w-11 h-11 rounded-full bg-gold-500/[0.07] border border-gold-500/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold-500/[0.12] group-hover:border-gold-500/20 transition-all duration-300">
                  <f.icon className="w-5 h-5 text-gold-300" />
                </div>
                <p className="text-[12px] font-bold text-white mb-1.5">{f.title}</p>
                <p className="text-[11px] text-zinc-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/40 px-6 py-5">
        <div className="max-w-3xl mx-auto flex justify-between items-center flex-wrap gap-3">
          <div className="flex items-center gap-5 text-[11px] text-zinc-600">
            <span>© 2025 JOBRA Intelligence</span>
            <Link href="#" className="hover:text-zinc-400 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors">Terms</Link>
          </div>
          <span className="text-[11px] text-zinc-700 font-mono">v2.43</span>
        </div>
      </footer>
    </div>
  );
}
