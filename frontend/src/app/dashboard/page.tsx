"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import { AlertCircle, CheckCircle, Zap, Clock, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { type AnalysisResponse, type ATSAnalysis, parseScore, toArray, improveResume } from "@/lib/api";

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [improving, setImproving] = useState(false);
  const [improveError, setImproveError] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("ats_analysis");
    if (stored) {
      try { setData(JSON.parse(stored)); } catch { /* ignore */ }
    }
  }, []);

  if (!data) {
    return (
      <DashboardLayout headerTitle="ATS Performance Audit">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 16 }}>
          <Sparkles style={{ width: 40, height: 40, color: "#14b8a6" }} />
          <p style={{ fontSize: 16, color: "white", fontWeight: 600 }}>No Analysis Found</p>
          <p style={{ fontSize: 13, color: "#71717a" }}>Upload your resume and analyze it first</p>
          <button onClick={() => router.push("/resume-analysis")} style={{
            padding: "10px 28px", borderRadius: 20, backgroundColor: "#14b8a6",
            color: "white", fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer", marginTop: 8,
          }}>
            Go to Resume Analysis
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const analysis: ATSAnalysis = data.analysis;
  const atsScore = analysis.ATS_Score || 0;
  const summary = toArray(analysis.Summary);
  const suggestions = toArray(analysis.Suggestions_for_Improvement);
  const keySkills = analysis.Key_Skills || [];
  const missingKw = analysis.Missing_Keywords || {};
  const strengths = toArray(analysis.Resume_Strength);
  const achievements = toArray(analysis.Achievements_or_Certifications);
  const breakdown = analysis.Score_Breakdown || {};

  const scoreItems = [
    { label: "FORMAT", value: parseScore(breakdown.FORMAT), color: parseScore(breakdown.FORMAT) >= 70 ? "#14b8a6" : "#ef4444" },
    { label: "SKILLS", value: parseScore(breakdown.SKILLS), color: parseScore(breakdown.SKILLS) >= 70 ? "#14b8a6" : "#ef4444" },
    { label: "EXPERIENCE", value: parseScore(breakdown.EXPERIENCE), color: parseScore(breakdown.EXPERIENCE) >= 70 ? "#14b8a6" : "#ef4444" },
    { label: "EDUCATION", value: parseScore(breakdown.EDUCATION), color: parseScore(breakdown.EDUCATION) >= 70 ? "#14b8a6" : "#ef4444" },
  ];

  const missingEntries = Object.entries(missingKw).filter(([, v]) => v);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - atsScore / 100);

  const handleImprove = async () => {
    if (!data.analysis_id) return;
    setImproving(true);
    setImproveError(null);
    try {
      const result = await improveResume(data.analysis_id);
      sessionStorage.setItem("improved_resume", JSON.stringify(result.improved_resume));
      router.push("/resume-templates");
    } catch (err) {
      setImproveError(err instanceof Error ? err.message : "Improvement failed");
    } finally {
      setImproving(false);
    }
  };

  return (
    <DashboardLayout headerTitle="ATS Performance Audit">
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Summary + Missing Keywords Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16 }}>
          <div style={{
            backgroundColor: "#111113", border: "1px solid #1e1e22", borderRadius: 14,
            padding: 28, display: "flex", alignItems: "flex-start", gap: 28,
          }}>
            <div style={{ position: "relative", width: 130, height: 130, flexShrink: 0 }}>
              <svg width="130" height="130" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="65" cy="65" r={radius} stroke="#1e1e22" strokeWidth="9" fill="none" />
                <circle cx="65" cy="65" r={radius} stroke="#14b8a6" strokeWidth="9" fill="none"
                  strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 34, fontWeight: 700, color: "white" }}>{atsScore}%</span>
                <span style={{ fontSize: 10, color: "#14b8a6", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Match</span>
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: "white", marginBottom: 10, fontFamily: "var(--font-abhaya-libre)" }}>Summary</h2>
              <div style={{ fontSize: 13, color: "#a1a1aa", lineHeight: 1.7, marginBottom: 20 }}>
                {summary.map((s, i) => <p key={i} style={{ marginBottom: 4 }}>• {s}</p>)}
              </div>
              <button onClick={handleImprove} disabled={improving} style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                backgroundColor: "white", color: "black",
                padding: "10px 20px", borderRadius: 8, border: "none",
                fontSize: 13, fontWeight: 600, cursor: improving ? "not-allowed" : "pointer",
                opacity: improving ? 0.6 : 1,
              }}>
                {improving ? <Loader2 style={{ width: 14, height: 14, animation: "spin 1s linear infinite" }} /> : <Sparkles style={{ width: 14, height: 14 }} />}
                {improving ? "Improving..." : "Upgrade Your Resume"}
              </button>
              {improveError && <p style={{ fontSize: 11, color: "#ef4444", marginTop: 8 }}>{improveError}</p>}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Missing Keywords */}
            <div style={{ backgroundColor: "#111113", border: "1px solid #1e1e22", borderRadius: 14, padding: 20, flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <AlertCircle style={{ width: 14, height: 14, color: "#ef4444" }} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#ef4444", textTransform: "uppercase", letterSpacing: 0.5 }}>Missing Keywords</span>
                </div>
                <span style={{ fontSize: 10, fontWeight: 600, color: "#14b8a6", backgroundColor: "rgba(20,184,166,0.1)", padding: "3px 8px", borderRadius: 10 }}>
                  +{missingEntries.length}
                </span>
              </div>
              {missingEntries.length > 0 ? (
                <div style={{ fontSize: 11, color: "#71717a", lineHeight: 1.8 }}>
                  {missingEntries.map(([section, msg], i) => (
                    <p key={i}><strong style={{ color: "#a1a1aa" }}>{section}:</strong> {msg}</p>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: 12, color: "#71717a" }}>No missing keywords found.</p>
              )}
            </div>

            {/* Key Skills */}
            <div style={{ backgroundColor: "#111113", border: "1px solid #1e1e22", borderRadius: 14, padding: 20, flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                <CheckCircle style={{ width: 14, height: 14, color: "#14b8a6" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "white", textTransform: "uppercase", letterSpacing: 0.5 }}>Key Skills</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {keySkills.slice(0, 8).map((skill, i) => (
                  <span key={i} style={{
                    fontSize: 11, color: "#14b8a6",
                    backgroundColor: "rgba(20,184,166,0.08)", border: "1px solid rgba(20,184,166,0.15)",
                    padding: "4px 10px", borderRadius: 6,
                  }}>+ {skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Score Breakdown + Suggestions */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ backgroundColor: "#111113", border: "1px solid #1e1e22", borderRadius: 14, padding: 24 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: "white", textTransform: "uppercase", letterSpacing: 1, marginBottom: 24, fontFamily: "var(--font-abhaya-libre)" }}>
              Score Breakdown
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {scoreItems.map((item) => (
                <div key={item.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: item.color }} />
                      <span style={{ fontSize: 12, color: "#a1a1aa", fontWeight: 500 }}>{item.label}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "white" }}>{item.value}%</span>
                  </div>
                  <div style={{ height: 6, backgroundColor: "#1e1e22", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${item.value}%`, backgroundColor: item.color, borderRadius: 4 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: "#111113", border: "1px solid #1e1e22", borderRadius: 14, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <Sparkles style={{ width: 16, height: 16, color: "#14b8a6" }} />
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "white", textTransform: "uppercase", letterSpacing: 1, fontFamily: "var(--font-abhaya-libre)" }}>
                Suggestions for Improvement
              </h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {suggestions.slice(0, 5).map((text, i) => (
                <p key={i} style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.6, paddingLeft: 8, borderLeft: "2px solid #1e1e22" }}>
                  {text}
                </p>
              ))}
            </div>
            <button style={{
              width: "100%", marginTop: 20, padding: "12px 16px", borderRadius: 10,
              backgroundColor: "#18181b", border: "1px solid #27272a",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              cursor: "pointer", color: "white",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Sparkles style={{ width: 14, height: 14, color: "#14b8a6" }} />
                <span style={{ fontSize: 12, fontWeight: 500 }}>AI Expert Prediction: {atsScore}% Interview Chance</span>
              </div>
              <ArrowRight style={{ width: 14, height: 14, color: "#71717a" }} />
            </button>
          </div>
        </div>

        {/* Strengths + Achievements */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ backgroundColor: "#111113", border: "1px solid #1e1e22", borderRadius: 14, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <Zap style={{ width: 16, height: 16, color: "#14b8a6" }} />
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "white", fontFamily: "var(--font-abhaya-libre)" }}>Resume Strength</h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {strengths.map((s, i) => (
                <div key={i} style={{
                  backgroundColor: "#0c0c10", border: "1px solid #1e1e22", borderRadius: 10,
                  padding: 16, display: "flex", alignItems: "flex-start", gap: 12,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, backgroundColor: "#18181b",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Zap style={{ width: 16, height: 16, color: "#14b8a6" }} />
                  </div>
                  <p style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.6 }}>{s}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: "#111113", border: "1px solid #1e1e22", borderRadius: 14, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <Clock style={{ width: 16, height: 16, color: "#14b8a6" }} />
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "white", fontFamily: "var(--font-abhaya-libre)" }}>Achievements & Certifications</h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {achievements.length > 0 ? achievements.map((a, i) => (
                <div key={i} style={{
                  backgroundColor: "#0c0c10", border: "1px solid #1e1e22", borderRadius: 10,
                  padding: 16, display: "flex", alignItems: "flex-start", gap: 12,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, backgroundColor: "#18181b",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <CheckCircle style={{ width: 16, height: 16, color: "#14b8a6" }} />
                  </div>
                  <p style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.6 }}>{a}</p>
                </div>
              )) : (
                <p style={{ fontSize: 12, color: "#52525b" }}>No specific achievements or certifications found.</p>
              )}
            </div>
          </div>
        </div>

        {/* Upgrade Button */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 8, paddingBottom: 16 }}>
          <button onClick={handleImprove} disabled={improving} style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            backgroundColor: "transparent", color: "white",
            padding: "12px 32px", borderRadius: 24,
            border: "1px solid #27272a", fontSize: 13, fontWeight: 500,
            cursor: improving ? "not-allowed" : "pointer",
          }}>
            {improving ? <Loader2 style={{ width: 14, height: 14, animation: "spin 1s linear infinite" }} /> : <Sparkles style={{ width: 14, height: 14, color: "#14b8a6" }} />}
            {improving ? "Improving..." : "Upgrade Your Resume"}
          </button>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </DashboardLayout>
  );
}
