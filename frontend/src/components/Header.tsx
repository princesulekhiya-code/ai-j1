"use client";

import Link from "next/link";
import { Menu, X, ChevronDown, FileSearch, FileText, Mic, Briefcase, Zap, Crown, Building2, Users, Lightbulb, Award, ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { LogoImage } from "@/components/LogoImage";

const SERVICE_ITEMS = [
  { label: "Resume Analysis", href: "/resume-analysis", desc: "AI-powered ATS score & optimization", icon: FileSearch, color: "text-purple-400" },
  { label: "Resume Builder", href: "/resume-builder", desc: "Build ATS-friendly professional resumes", icon: FileText, color: "text-blue-400" },
  { label: "Interview Prep", href: "/interview", desc: "AI mock interview simulator", icon: Mic, color: "text-emerald-400" },
  { label: "Job Matching", href: "/job-matches", desc: "Smart role compatibility scoring", icon: Briefcase, color: "text-amber-400" },
];

const PRICE_ITEMS = [
  { label: "Free", href: "#pricing", desc: "Basic ATS analysis, 3 scans/month", icon: Zap, tag: "Current" },
  { label: "Pro", href: "#pricing", desc: "Unlimited scans, AI resume builder", icon: Crown, tag: "$19/mo" },
  { label: "Enterprise", href: "#pricing", desc: "Team analytics, priority support", icon: Building2, tag: "Custom" },
];

const ABOUT_ITEMS = [
  { label: "About Us", href: "#about", desc: "Our mission to revolutionize hiring", icon: Users },
  { label: "How It Works", href: "#features", desc: "See JOBRA's AI engine in action", icon: Lightbulb },
  { label: "Success Stories", href: "#testimonials", desc: "Real results from real professionals", icon: Award },
];

function MegaDropdown({ children, trigger, wide = false }: { children: React.ReactNode; trigger: string; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timeout = useRef<NodeJS.Timeout>();

  const enter = () => { clearTimeout(timeout.current); setOpen(true); };
  const leave = () => { timeout.current = setTimeout(() => setOpen(false), 150); };

  useEffect(() => {
    return () => clearTimeout(timeout.current);
  }, []);

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        className={`flex items-center gap-1.5 text-[13.5px] font-medium px-4 py-2 rounded-lg transition-all duration-200 ${
          open ? "text-foreground bg-white/[0.04]" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        {trigger}
        <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 z-50 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className={`rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.04)] ${wide ? "w-[480px]" : "w-[300px]"}`}>
          <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-white/[0.03] backdrop-blur-xl border-l border-t border-white/[0.08]" />
          {children}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (!href.startsWith("#")) return;
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#060712]/85 backdrop-blur-2xl border-b border-white/[0.04] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="group-hover:scale-105 transition-transform duration-300">
            <LogoImage size={38} />
          </div>
          <span className="text-[18px] font-bold tracking-wide text-foreground" style={{ fontFamily: "var(--font-abhaya)" }}>JOBRA</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {/* Service Dropdown */}
          <MegaDropdown trigger="Service" wide>
            <div className="p-2">
              {SERVICE_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-3.5 px-3.5 py-3 rounded-xl hover:bg-white/[0.06] transition-all duration-200 group/item"
                >
                  <div className={`w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-white/[0.1] group-hover/item:border-white/[0.14] transition-all duration-200 ${item.color}`}>
                    <item.icon className="w-[18px] h-[18px]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13.5px] font-semibold text-foreground/90 group-hover/item:text-foreground transition-colors">{item.label}</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground/0 group-hover/item:text-muted-foreground/50 -translate-x-1 group-hover/item:translate-x-0 transition-all duration-200" />
                    </div>
                    <span className="text-[11.5px] text-muted-foreground/50 leading-tight">{item.desc}</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="border-t border-white/[0.06] px-4 py-3 flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground/30">All services are AI-powered</span>
              <Link href="/dashboard" className="text-[11px] font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </MegaDropdown>

          {/* Price Dropdown */}
          <MegaDropdown trigger="Price">
            <div className="p-2">
              {PRICE_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-white/[0.06] transition-all duration-200 group/item"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center shrink-0 text-primary group-hover/item:bg-white/[0.1] group-hover/item:border-white/[0.14] transition-all duration-200">
                    <item.icon className="w-[18px] h-[18px]" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[13.5px] font-semibold text-foreground/90 group-hover/item:text-foreground transition-colors">{item.label}</span>
                    <p className="text-[11px] text-muted-foreground/50">{item.desc}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/[0.04] text-muted-foreground/50 border border-white/[0.06]">{item.tag}</span>
                </Link>
              ))}
            </div>
          </MegaDropdown>

          {/* About Dropdown */}
          <MegaDropdown trigger="About">
            <div className="p-2">
              {ABOUT_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-white/[0.06] transition-all duration-200 group/item"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center shrink-0 text-muted-foreground group-hover/item:text-primary group-hover/item:bg-white/[0.1] group-hover/item:border-white/[0.14] transition-all duration-200">
                    <item.icon className="w-[18px] h-[18px]" />
                  </div>
                  <div>
                    <span className="text-[13.5px] font-semibold text-foreground/90 group-hover/item:text-foreground transition-colors">{item.label}</span>
                    <p className="text-[11px] text-muted-foreground/50">{item.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </MegaDropdown>
        </nav>

        {/* Right Side */}
        <div className="hidden lg:flex items-center gap-2">
          <Link href="/login" className="text-[13px] font-medium text-muted-foreground px-4 py-2 rounded-lg hover:text-foreground transition-colors duration-200">
            Login
          </Link>
          <Link
            href="/login"
            className="group relative text-[13px] font-semibold px-5 py-2 rounded-lg bg-white text-[#0a0b1a] hover:bg-white/90 transition-all duration-200 overflow-hidden"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-muted-foreground hover:text-foreground p-2 rounded-lg transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-[#0a0b1a]/98 backdrop-blur-2xl border-t border-white/[0.04] px-5 pb-6 pt-3 overflow-y-auto max-h-[calc(80vh-64px)]">
          <MobileSection title="Services" items={SERVICE_ITEMS.map(i => ({ ...i, iconEl: i.icon }))} onClose={() => setMobileOpen(false)} />
          <MobileSection title="Pricing" items={PRICE_ITEMS.map(i => ({ label: i.label, href: i.href, desc: i.desc, iconEl: i.icon }))} onClose={() => setMobileOpen(false)} scrollTo={scrollTo} />
          <MobileSection title="About" items={ABOUT_ITEMS.map(i => ({ label: i.label, href: i.href, desc: i.desc, iconEl: i.icon }))} onClose={() => setMobileOpen(false)} scrollTo={scrollTo} />

          <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/[0.04]">
            <Link href="/login" className="text-[14px] font-medium text-muted-foreground px-4 py-3 rounded-xl text-center hover:bg-white/[0.03] transition-all" onClick={() => setMobileOpen(false)}>Login</Link>
            <Link href="/login" className="text-[14px] font-semibold px-5 py-3 rounded-xl bg-white text-[#0a0b1a] text-center hover:bg-white/90 transition-all" onClick={() => setMobileOpen(false)}>Get Started</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileSection({ title, items, onClose, scrollTo }: {
  title: string;
  items: { label: string; href: string; desc: string; iconEl: React.ComponentType<{ className?: string }> }[];
  onClose: () => void;
  scrollTo?: (href: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.03]">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-[14px] font-semibold text-foreground/90 px-3 py-3.5 transition-colors"
      >
        {title}
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-[400px] opacity-100 pb-2" : "max-h-0 opacity-0"}`}>
        {items.map((child) => (
          <Link
            key={child.label}
            href={child.href}
            onClick={() => { onClose(); scrollTo?.(child.href); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.03] transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-muted-foreground shrink-0">
              <child.iconEl className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[13px] font-medium text-foreground/90">{child.label}</span>
              <p className="text-[11px] text-muted-foreground/50">{child.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
