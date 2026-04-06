"use client";

import Link from "next/link";
import { useState } from "react";
import { X, Mail, ChevronDown, ArrowRight, Eye, EyeOff, Lock } from "lucide-react";
import { LogoImage } from "@/components/LogoImage";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<"signup" | "signin">("signup");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg,
        hsl(var(--background)) 0%,
        hsl(258 45% 12%) 28%,
        hsl(var(--background)) 52%,
        hsl(230 50% 8%) 78%,
        hsl(var(--background)) 100%)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background blobs */}
      <div style={{ position: "absolute", top: "20%", left: "15%", width: 300, height: 300, borderRadius: "50%", background: "hsl(var(--primary) / 0.12)", filter: "blur(100px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "15%", width: 250, height: 250, borderRadius: "50%", background: "hsl(var(--accent) / 0.1)", filter: "blur(100px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", left: "60%", width: 200, height: 200, borderRadius: "50%", background: "hsl(258 50% 35% / 0.12)", filter: "blur(80px)", pointerEvents: "none" }} />

      {/* Card — glass + card token */}
      <div
        className="glass-card"
        style={{
        width: "100%",
        maxWidth: 400,
          background: "hsl(var(--card) / 0.75)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
          border: "1px solid hsl(var(--border) / 0.6)",
        borderRadius: 20,
        padding: "28px 28px 24px",
        position: "relative",
        }}
      >
        {/* Close button */}
        <Link href="/" style={{
          position: "absolute", top: 20, right: 20,
          width: 32, height: 32, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "hsl(var(--muted-foreground))", textDecoration: "none",
          background: "hsl(var(--foreground) / 0.06)",
        }}>
          <X style={{ width: 18, height: 18 }} />
        </Link>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <LogoImage size={36} />
          <span style={{ fontSize: 18, fontWeight: 700, color: "hsl(var(--foreground))", letterSpacing: 1, fontFamily: "var(--font-abhaya)" }}>JOBRA</span>
        </div>

        {/* Tabs */}
        <div style={{
          display: "inline-flex",
          background: "hsl(var(--foreground) / 0.06)",
          borderRadius: 999,
          padding: 3,
          marginBottom: 28,
        }}>
          <button
            onClick={() => setActiveTab("signup")}
            style={{
              padding: "8px 22px", borderRadius: 999, fontSize: 13, fontWeight: 600,
              border: "none", cursor: "pointer",
              background: activeTab === "signup" ? "hsl(var(--foreground) / 0.12)" : "transparent",
              color: activeTab === "signup" ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
            }}
          >
            Sign up
          </button>
          <button
            onClick={() => setActiveTab("signin")}
            style={{
              padding: "8px 22px", borderRadius: 999, fontSize: 13, fontWeight: 600,
              border: "none", cursor: "pointer",
              background: activeTab === "signin" ? "hsl(var(--foreground) / 0.12)" : "transparent",
              color: activeTab === "signin" ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
            }}
          >
            Sign in
          </button>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "hsl(var(--foreground))", marginBottom: 24 }}>
          {activeTab === "signup" ? "Create an account" : "Welcome back"}
        </h1>

        {activeTab === "signup" ? (
          <>
            {/* First + Last name */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
              <input
                type="text"
                placeholder="John"
                defaultValue="John"
                style={{
                  padding: "12px 14px", fontSize: 13, borderRadius: 10,
                  backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))",
                  color: "hsl(var(--foreground))", outline: "none", width: "100%", boxSizing: "border-box",
                }}
              />
              <input
                type="text"
                placeholder="Last name"
                style={{
                  padding: "12px 14px", fontSize: 13, borderRadius: 10,
                  backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))",
                  color: "hsl(var(--foreground))", outline: "none", width: "100%", boxSizing: "border-box",
                }}
              />
            </div>

            {/* Email */}
            <div style={{ position: "relative", marginBottom: 12 }}>
              <Mail style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "hsl(var(--muted-foreground))" }} />
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  width: "100%", padding: "12px 14px 12px 40px", fontSize: 13, borderRadius: 10,
                  backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))",
                  color: "hsl(var(--foreground))", outline: "none", boxSizing: "border-box",
                }}
              />
            </div>

            {/* Phone */}
            <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 24, borderRadius: 10, backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))", overflow: "hidden" }}>
              <button style={{
                display: "flex", alignItems: "center", gap: 6, padding: "12px 12px",
                background: "none", border: "none", borderRight: "1px solid hsl(var(--border))",
                color: "hsl(var(--foreground))", cursor: "pointer", fontSize: 14, flexShrink: 0,
              }}>
                <span style={{ fontSize: 16 }}>🇺🇸</span>
                <ChevronDown style={{ width: 12, height: 12, color: "hsl(var(--muted-foreground))" }} />
              </button>
              <input
                type="tel"
                placeholder="(775) 351-6501"
                style={{
                  flex: 1, padding: "12px 14px", fontSize: 13,
                  backgroundColor: "transparent", border: "none",
                  color: "hsl(var(--foreground))", outline: "none", boxSizing: "border-box",
                }}
              />
            </div>

            {/* Create button */}
            <Link href="/dashboard" style={{ textDecoration: "none" }}>
              <button style={{
                width: "100%", padding: "13px 0", borderRadius: 10,
                background: "linear-gradient(to bottom, hsl(var(--foreground) / 0.95), hsl(var(--foreground) / 0.88))",
                color: "hsl(var(--background))", fontSize: 14, fontWeight: 600,
                border: "none", cursor: "pointer",
                marginBottom: 20,
              }}>
                Create an account
              </button>
            </Link>
          </>
        ) : (
          <>
            {/* Email */}
            <div style={{ position: "relative", marginBottom: 12 }}>
              <Mail style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "hsl(var(--muted-foreground))" }} />
              <input
                type="email"
                placeholder="name@company.com"
                style={{
                  width: "100%", padding: "12px 14px 12px 40px", fontSize: 13, borderRadius: 10,
                  backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))",
                  color: "hsl(var(--foreground))", outline: "none", boxSizing: "border-box",
                }}
              />
            </div>

            {/* Password */}
            <div style={{ position: "relative", marginBottom: 24 }}>
              <Lock style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "hsl(var(--muted-foreground))" }} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                style={{
                  width: "100%", padding: "12px 40px 12px 40px", fontSize: 13, borderRadius: 10,
                  backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))",
                  color: "hsl(var(--foreground))", outline: "none", boxSizing: "border-box",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "hsl(var(--muted-foreground))", padding: 0 }}
              >
                {showPassword ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
              </button>
            </div>

            {/* Sign in button */}
            <Link href="/dashboard" style={{ textDecoration: "none" }}>
              <button style={{
                width: "100%", padding: "13px 0", borderRadius: 10,
                background: "linear-gradient(to bottom, hsl(var(--foreground) / 0.95), hsl(var(--foreground) / 0.88))",
                color: "hsl(var(--background))", fontSize: 14, fontWeight: 600,
                border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                marginBottom: 20,
              }}>
                Sign In to JOBRA
                <ArrowRight style={{ width: 16, height: 16 }} />
              </button>
            </Link>
          </>
        )}

        {/* Divider */}
        <div style={{ position: "relative", marginBottom: 20 }}>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, backgroundColor: "hsl(var(--border))" }} />
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <span style={{
              backgroundColor: "hsl(var(--card))",
              padding: "0 14px",
              fontSize: 11, color: "hsl(var(--muted-foreground))", letterSpacing: 1.5, textTransform: "uppercase",
            }}>
              or sign in with
            </span>
          </div>
        </div>

        {/* Social Buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
          <button style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "11px 0", borderRadius: 10,
            backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))",
            color: "hsl(var(--foreground))", fontSize: 18, cursor: "pointer",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          </button>
          <button style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "11px 0", borderRadius: 10,
            backgroundColor: "hsl(var(--foreground) / 0.06)", border: "1px solid hsl(var(--border))",
            color: "hsl(var(--foreground))", fontSize: 18, cursor: "pointer",
          }}>
            <svg width="20" height="20" fill="white" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
          </button>
        </div>

        {/* Terms */}
        <p style={{ fontSize: 12, color: "hsl(var(--muted-foreground))", textAlign: "center" }}>
          By creating an account, you agree to our{" "}
          <Link href="#" style={{ color: "hsl(var(--muted-foreground))", textDecoration: "underline" }}>Terms & Service</Link>
        </p>
      </div>
    </div>
  );
}
