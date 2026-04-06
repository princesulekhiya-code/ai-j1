"use client";

import Link from "next/link";
import { Twitter, Linkedin, Instagram, Github, ArrowUp, Mail } from "lucide-react";
import { useState } from "react";
import { LogoImage } from "@/components/LogoImage";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) setSubscribed(true);
  };

  return (
    <footer className="relative bg-card border-t border-border">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto max-w-6xl px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <LogoImage size={44} />
              <span className="text-xl font-bold tracking-wide text-foreground" style={{ fontFamily: "var(--font-abhaya)" }}>JOBRA</span>
            </div>
            <p className="text-[13px] text-muted-foreground leading-relaxed mb-6 max-w-xs">
              Advancing career insights through cutting-edge AI. Empowering 12,000+ professionals to excel.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Instagram, label: "Instagram" },
                { icon: Github, label: "GitHub" },
              ].map(({ icon: Icon, label }) => (
                <Link key={label} href="#" className="w-9 h-9 bg-secondary/50 rounded-lg flex items-center justify-center hover:bg-primary/10 hover:text-primary border border-transparent hover:border-primary/20 transition-all duration-200" aria-label={label}>
                  <Icon className="w-4 h-4 text-muted-foreground" />
              </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "#about" },
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
              ].map((item) => (
                <li key={item.label}><Link href={item.href} className="text-[13px] text-muted-foreground hover:text-primary transition-colors duration-200">{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-wider">Product</h3>
            <ul className="space-y-2.5">
              {["Resume Analysis", "Interview Prep", "Resume Builder", "Job Matching"].map((item) => (
                <li key={item}><Link href="#" className="text-[13px] text-muted-foreground hover:text-primary transition-colors duration-200">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-wider">Stay Updated</h3>
            <p className="text-[13px] text-muted-foreground mb-4">Get weekly career insights and AI tips straight to your inbox.</p>
            {subscribed ? (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-primary/10 border border-primary/20">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-[13px] text-primary font-medium">Thanks for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all"
                />
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all duration-200 whitespace-nowrap">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-muted-foreground/40">© 2025 JOBRA · BUILT BY MARFLUX</p>
          <div className="flex items-center gap-6">
            <div className="flex gap-6 text-[11px] text-muted-foreground/40">
              <Link href="#" className="hover:text-muted-foreground transition-colors">Terms</Link>
              <Link href="#" className="hover:text-muted-foreground transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-muted-foreground transition-colors">Community</Link>
            </div>
            <button onClick={scrollToTop} className="w-9 h-9 rounded-lg bg-secondary/50 border border-border hover:border-primary/30 hover:bg-primary/10 flex items-center justify-center transition-all duration-200" aria-label="Back to top">
              <ArrowUp className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
