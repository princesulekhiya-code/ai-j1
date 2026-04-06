"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Zap, Crown, Building2, Sparkles } from "lucide-react";

const plans = [
  {
    id: "free",
    name: "Free",
    icon: Zap,
    price: { monthly: 0, yearly: 0 },
    desc: "Get started with basic ATS analysis",
    popular: false,
    features: [
      "3 resume scans / month",
      "General ATS score",
      "Basic keyword analysis",
      "1 resume template",
      "PDF export",
    ],
    cta: "Get Started Free",
    href: "/resume-analysis",
  },
  {
    id: "pro",
    name: "Pro",
    icon: Crown,
    price: { monthly: 19, yearly: 15 },
    desc: "Everything you need to land your dream job",
    popular: true,
    features: [
      "Unlimited resume scans",
      "Role-specific analysis",
      "Job description matching",
      "AI resume improvement",
      "All 22 resume templates",
      "PDF & DOCX export",
      "Interview prep access",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    href: "/login",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    price: { monthly: -1, yearly: -1 },
    desc: "For teams and recruitment agencies",
    popular: false,
    features: [
      "Everything in Pro",
      "Team analytics dashboard",
      "Bulk resume processing",
      "Custom branding",
      "API access",
      "Dedicated account manager",
      "SSO & SAML",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    href: "#",
  },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="py-24 px-6 cosmic-bg grid-bg relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
              Simple Pricing
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight"
            style={{ fontFamily: "var(--font-abhaya)" }}
          >
            Choose the plan that fits your{" "}
            <span className="bg-gradient-to-r from-primary via-purple-400 to-purple-300 bg-clip-text text-transparent">
              career goals
            </span>
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed">
            Start free and upgrade as you grow. No hidden fees.
          </p>

          <div className="flex items-center justify-center gap-3 mt-8">
            <span
              className={`text-sm font-medium transition-colors ${!yearly ? "text-foreground" : "text-muted-foreground"}`}
            >
              Monthly
            </span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                yearly ? "bg-primary" : "bg-switch-background"
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                  yearly ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${yearly ? "text-foreground" : "text-muted-foreground"}`}
            >
              Yearly
            </span>
            {yearly && (
              <span className="text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {plans.map((plan) => {
            const price =
              plan.price.monthly === -1
                ? null
                : yearly
                  ? plan.price.yearly
                  : plan.price.monthly;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 transition-all duration-500 border ${
                  plan.popular
                    ? "bg-card border-primary/30 shadow-[0_0_40px_hsl(var(--primary)/0.08)] scale-[1.03]"
                    : "bg-card/50 border-border/50 hover:border-border hover:bg-card/80"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-4 py-1 rounded-full shadow-[0_0_15px_rgba(152,168,246,0.3)]">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      plan.popular
                        ? "bg-primary/20 border border-primary/40"
                        : "bg-secondary border border-border"
                    }`}
                  >
                    <plan.icon
                      className={`w-5 h-5 ${plan.popular ? "text-primary" : "text-muted-foreground"}`}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {plan.name}
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                      {plan.desc}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  {price !== null ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        ${price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        /month
                      </span>
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-foreground">
                      Custom
                    </div>
                  )}
                  {yearly && price !== null && price > 0 && (
                    <p className="text-[11px] text-primary mt-1">
                      Billed ${price * 12}/year
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 mb-6">
                  {plan.features.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-[13px]"
                    >
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? "text-primary" : "text-muted-foreground"}`}
                      />
                      <span className="text-muted-foreground">{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={plan.href}
                  className={`block text-center py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    plan.popular
                      ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(152,168,246,0.15)] hover:shadow-[0_0_30px_rgba(152,168,246,0.25)] hover:scale-[1.02]"
                      : "bg-secondary border border-border text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
