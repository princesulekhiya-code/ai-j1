"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Search, FileText, Briefcase, MessageSquare, Users,
  User, Settings, LogOut, Bell,
} from "lucide-react";
import { LogoImage } from "@/components/LogoImage";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Search, label: "Resume Analysis", href: "/resume-analysis" },
  { icon: FileText, label: "Resume Builder", href: "/resume-builder" },
  { icon: Briefcase, label: "Job Matches", href: "/job-matches" },
  { icon: MessageSquare, label: "AI Interview", href: "/interview" },
  { icon: Users, label: "Mentors", href: "/mentors" },
];

const bottomMenuItems = [
  { icon: User, label: "Profile", href: "/profile" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: LogOut, label: "Logout", href: "/login", isLogout: true },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  userName?: string;
  headerTitle?: string;
  hideHeader?: boolean;
}

export function DashboardLayout({ children, userName = "Marcus Vane", headerTitle, hideHeader }: DashboardLayoutProps) {
  const pathname = usePathname();

  return (
    <div style={{ display: "flex", height: "100vh", backgroundColor: "hsl(var(--background))" }}>
      {/* Sidebar */}
      <aside style={{
        width: 180, backgroundColor: "hsl(var(--card))", borderRight: "1px solid hsl(var(--border))",
        display: "flex", flexDirection: "column",
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid hsl(var(--border))" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <LogoImage size={32} />
              <span style={{ fontSize: 16, fontWeight: 700, color: "hsl(var(--foreground))", letterSpacing: 1, fontFamily: "var(--font-abhaya)" }}>JOBRA</span>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href === "/resume-builder" && pathname?.startsWith("/resume-builder"));
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "9px 12px", borderRadius: 8, fontSize: 12.5,
                  textDecoration: "none",
                  color: isActive ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
                  backgroundColor: isActive ? "hsl(var(--secondary))" : "transparent",
                  border: isActive ? "1px solid hsl(var(--border))" : "1px solid transparent",
                  fontWeight: isActive ? 500 : 400,
                }}
              >
                <item.icon style={{ width: 16, height: 16 }} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div style={{ padding: "12px 10px", borderTop: "1px solid hsl(var(--border))", display: "flex", flexDirection: "column", gap: 2 }}>
          {bottomMenuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "9px 12px", borderRadius: 8, fontSize: 12.5,
                textDecoration: "none",
                color: item.isLogout ? "hsl(var(--destructive))" : "hsl(var(--muted-foreground))",
              }}
            >
              <item.icon style={{ width: 16, height: 16 }} />
              {item.label}
            </Link>
          ))}
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        {!hideHeader && (
          <header style={{
            backgroundColor: "hsl(var(--card))", borderBottom: "1px solid hsl(var(--border))",
            padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: "hsl(var(--foreground))" }}>
                {headerTitle || menuItems.find((item) => item.href === pathname)?.label || "Dashboard"}
              </h2>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "hsl(var(--muted-foreground))", padding: 0, position: "relative" }}>
                <Bell style={{ width: 18, height: 18 }} />
                <div style={{
                  position: "absolute", top: -2, right: -2, width: 8, height: 8,
                  borderRadius: "50%", backgroundColor: "hsl(var(--destructive))",
                }} />
              </button>

              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                backgroundColor: "hsl(var(--border))", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 600, color: "hsl(var(--foreground))", cursor: "pointer",
              }}>
                {userName.split(" ").map((n) => n[0]).join("")}
              </div>
            </div>
          </header>
        )}

        {/* Content */}
        <main style={{ flex: 1, overflowY: "auto" }}>{children}</main>

        {/* Footer */}
        <footer style={{
          borderTop: "1px solid hsl(var(--border))", padding: "10px 24px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div style={{ fontSize: 10, color: "hsl(var(--muted-foreground))" }}>
            &copy; 2024 JOBRA Inc. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 20, fontSize: 10, color: "hsl(var(--muted-foreground))" }}>
            <span>Terms</span>
            <span>Privacy</span>
            <span>Status</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
