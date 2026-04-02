"use client";

import Link from "next/link";
import { ChevronDown, Sparkles, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-gold-500/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-200">
            <Sparkles className="w-4 h-4 text-gold-300" />
          </div>
          <span className="text-lg font-bold tracking-wide text-gold-300">JOBRA</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {["Service", "Price", "About"].map((item) => (
            <button
              key={item}
              className="flex items-center gap-1 text-[13px] font-medium text-zinc-400 px-4 py-2 rounded-lg hover:text-white hover:bg-white/[0.05] transition-all duration-200"
            >
              {item}
              <ChevronDown className="w-3 h-3 opacity-50" />
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-[13px] font-medium text-zinc-400 px-4 py-2 rounded-lg hover:text-white hover:bg-white/[0.05] transition-all duration-200">
            Log in
          </Link>
          <Link href="/login" className="text-[13px] font-semibold px-5 py-2 rounded-lg bg-white text-zinc-900 hover:bg-zinc-200 shadow-[0_0_12px_rgba(255,255,255,0.06)] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-200">
            Get Started
          </Link>
        </div>

        <button className="md:hidden text-zinc-400 hover:text-white p-2 rounded-lg hover:bg-white/[0.05] transition-all" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-gold-500/[0.06] px-6 pb-6 pt-2">
          <nav className="flex flex-col gap-1 mb-4">
            {["Service", "Price", "About"].map((item) => (
              <button key={item} className="flex items-center justify-between text-[14px] font-medium text-zinc-400 px-4 py-3 rounded-lg hover:text-white hover:bg-white/[0.05] transition-all">
                {item}
                <ChevronDown className="w-3.5 h-3.5 opacity-50" />
              </button>
            ))}
          </nav>
          <div className="flex flex-col gap-2">
            <Link href="/login" className="text-[14px] font-medium text-zinc-400 px-4 py-3 rounded-lg text-center hover:text-white hover:bg-white/[0.05] transition-all" onClick={() => setMobileOpen(false)}>Log in</Link>
            <Link href="/login" className="text-[14px] font-semibold px-5 py-3 rounded-lg bg-white text-zinc-900 text-center hover:bg-zinc-200 transition-all" onClick={() => setMobileOpen(false)}>Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
