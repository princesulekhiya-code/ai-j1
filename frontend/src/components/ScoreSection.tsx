"use client";

import { useRouter } from "next/navigation";
import { Upload, FileText, CheckCircle, Zap } from "lucide-react";
import { useState, useRef } from "react";

export function ScoreSection() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    <section style={{ padding: "96px 24px", backgroundColor: "black", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(212,175,55,0.4), transparent)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(99,102,241,0.4), transparent)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 500, height: 500, background: "rgba(212,175,55,0.05)", borderRadius: "50%", filter: "blur(120px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 640, margin: "0 auto", position: "relative", zIndex: 10 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "4px 14px", borderRadius: 999,
            backgroundColor: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)",
            marginBottom: 20,
          }}>
            <Zap style={{ width: 12, height: 12, color: "#d4af37" }} />
            <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase", color: "#d4af37" }}>
              AI-Powered Analysis
            </span>
          </div>
          <h2 style={{ fontFamily: "var(--font-abhaya-libre)", fontSize: 36, fontWeight: 700, color: "white", marginBottom: 12 }}>
            Ready to see your score?
          </h2>
          <p style={{ fontSize: 14, color: "#71717a" }}>
            Upload your current resume and get an instant ATS compatibility report.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          style={{ display: "none" }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />

        <div
          style={{
            position: "relative",
            border: `2px dashed ${isDragging ? "#d4af37" : file ? "rgba(212,175,55,0.5)" : "#3f3f46"}`,
            borderRadius: 16, padding: 40, marginBottom: 24, cursor: "pointer", textAlign: "center",
            backgroundColor: isDragging ? "rgba(212,175,55,0.05)" : file ? "rgba(212,175,55,0.05)" : "transparent",
            transition: "all 0.3s",
          }}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const f = e.dataTransfer.files[0];
            if (f) handleFile(f);
          }}
          onClick={() => { if (!file) fileInputRef.current?.click(); }}
        >
          {file ? (
            <>
              <div style={{ width: 56, height: 56, borderRadius: "50%", backgroundColor: "rgba(212,175,55,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <CheckCircle style={{ width: 28, height: 28, color: "#d4af37" }} />
              </div>
              <p style={{ fontSize: 16, fontWeight: 600, color: "white", marginBottom: 4 }}>Upload Complete!</p>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "#27272a", borderRadius: 8, padding: "8px 16px", marginTop: 8 }}>
                <FileText style={{ width: 16, height: 16, color: "#d4af37" }} />
                <span style={{ fontSize: 13, color: "white" }}>{file.name}</span>
                <button
                  style={{ color: "#71717a", background: "none", border: "none", cursor: "pointer", marginLeft: 4, fontSize: 12 }}
                  onClick={(e) => { e.stopPropagation(); setFile(null); setError(null); }}
                >
                  ✕
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={{
                width: 56, height: 56, borderRadius: "50%",
                border: `1px solid ${isDragging ? "#d4af37" : "#3f3f46"}`,
                backgroundColor: isDragging ? "rgba(212,175,55,0.2)" : "#27272a",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 20px", transition: "all 0.3s",
              }}>
                <Upload style={{ width: 24, height: 24, color: isDragging ? "#d4af37" : "#d4d4d8" }} />
              </div>
              <p style={{ fontSize: 16, fontWeight: 600, color: "white", marginBottom: 6 }}>
                {isDragging ? "Drop your resume here" : "Click to select or drag and drop"}
              </p>
              <p style={{ fontSize: 13, color: "#52525b" }}>PDF, DOCX up to 2MB</p>
            </>
          )}

          {[
            { top: 12, left: 12, borderTop: "2px solid rgba(212,175,55,0.3)", borderLeft: "2px solid rgba(212,175,55,0.3)", borderTopLeftRadius: 4 },
            { top: 12, right: 12, borderTop: "2px solid rgba(212,175,55,0.3)", borderRight: "2px solid rgba(212,175,55,0.3)", borderTopRightRadius: 4 },
            { bottom: 12, left: 12, borderBottom: "2px solid rgba(212,175,55,0.3)", borderLeft: "2px solid rgba(212,175,55,0.3)", borderBottomLeftRadius: 4 },
            { bottom: 12, right: 12, borderBottom: "2px solid rgba(212,175,55,0.3)", borderRight: "2px solid rgba(212,175,55,0.3)", borderBottomRightRadius: 4 },
          ].map((s, i) => (
            <div key={i} style={{ position: "absolute", width: 12, height: 12, ...s } as React.CSSProperties} />
          ))}
        </div>

        {error && (
          <div style={{
            textAlign: "center", marginBottom: 16, padding: "10px 16px",
            backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 8, color: "#ef4444", fontSize: 13,
          }}>
            {error}
          </div>
        )}

        <div style={{ textAlign: "center" }}>
          <button
            onClick={file ? handleGoToAnalysis : () => fileInputRef.current?.click()}
            style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
              padding: "12px 48px", borderRadius: 999,
              backgroundColor: file ? "#b8942e" : "white",
              color: file ? "white" : "black",
              fontSize: 14, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase",
              border: "none", cursor: "pointer",
              transition: "all 0.3s",
            }}
          >
            {file ? "Choose Analysis Type →" : "Upload"}
          </button>
          {!file && (
            <p style={{ fontSize: 11, color: "#3f3f46", marginTop: 12 }}>No sign-up required</p>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, marginTop: 40, fontSize: 11, color: "#52525b" }}>
          {["ATS Compatible", "256-bit Encrypted", "Auto-deleted in 24h"].map((text, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 4, height: 4, borderRadius: "50%", backgroundColor: "#b8942e" }} />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
