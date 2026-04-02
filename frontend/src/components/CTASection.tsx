"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";

export function CTASection() {
  return (
    <section style={{ padding: "80px 24px", backgroundColor: "black" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{
          fontFamily: "var(--font-abhaya-libre)", fontSize: 36, fontWeight: 700,
          color: "white", lineHeight: 1.25, marginBottom: 16,
        }}>
          Ready to Engineer Your Next Career Move?
        </h2>

        <p style={{ fontSize: 14, color: "#71717a", maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.7 }}>
          Stop guessing and start performing. Upload your resume today and let Jobra&apos;s AI Intelligence handle the rest.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 28 }}>
          <Link href="/resume-analysis" style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            padding: "12px 28px", borderRadius: 999,
            backgroundColor: "white", color: "black",
            fontSize: 13, fontWeight: 600, textDecoration: "none",
          }}>
            Analyze My Resume Now
          </Link>
          <Link href="/dashboard" style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            padding: "12px 28px", borderRadius: 999,
            backgroundColor: "transparent", color: "white",
            fontSize: 13, fontWeight: 600, textDecoration: "none",
            border: "1px solid #3f3f46",
          }}>
            View Demo
          </Link>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
          {["Fortune 500", "NVIDIA AI Labs", "ISO Certified"].map((text, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#52525b" }}>
              <CheckCircle style={{ width: 14, height: 14 }} />
              <span style={{ textTransform: "uppercase", letterSpacing: 0.8 }}>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
