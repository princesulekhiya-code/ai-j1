"use client";

import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  { text: "JOBRA completely changed my job search. The ATS analysis showed exactly what recruiters were looking for. I landed my dream role within 2 weeks.", author: "Sarah Jackson", role: "Product Manager", company: "Google", rating: 5, scoreJump: "58% → 94%" },
  { text: "JOBRA's insightful direction not only guided my job search but also sharpened my interview skills. It's a must-have for any professional.", author: "Emily Wilson", role: "Marketing Director", company: "Meta", rating: 5, scoreJump: "45% → 89%" },
  { text: "The interview simulator walked me through real challenges. I felt so prepared that the actual interview felt easy. Absolutely recommend!", author: "Michael Brown", role: "Software Engineer", company: "Microsoft", rating: 5, scoreJump: "62% → 97%" },
  { text: "The ATS score analysis revealed gaps I never knew existed. Within 3 weeks of optimizing, I landed 4 interviews at top-tier companies.", author: "David Kim", role: "UX Designer", company: "Apple", rating: 5, scoreJump: "41% → 92%" },
  { text: "As a career switcher, JOBRA helped me identify transferable skills I didn't know I had. My resume score went from 42% to 91%.", author: "Priya Sharma", role: "Data Analyst", company: "Netflix", rating: 4, scoreJump: "42% → 91%" },
  { text: "The resume builder crafted a version that passed every ATS I submitted to. 5 offers in one month — that's the JOBRA effect.", author: "James Rodriguez", role: "Frontend Developer", company: "Spotify", rating: 5, scoreJump: "55% → 96%" },
];

function TestimonialCard({ testimonial, onHover }: { testimonial: typeof testimonials[0]; onHover: (h: boolean) => void }) {
  return (
    <div className="glow-border-hover min-w-[340px] max-w-[340px] flex-shrink-0" onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)}>
      <div className="glass-card rounded-xl p-6 h-full transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < testimonial.rating ? "fill-purple-400 text-purple-400" : "fill-none text-muted-foreground/20"}`} />
        ))}
      </div>
          <Quote className="w-5 h-5 text-primary/20" />
        </div>

        <p className="text-[13px] text-muted-foreground mb-5 leading-relaxed line-clamp-4">{testimonial.text}</p>

        {testimonial.scoreJump && (
          <div className="mb-4 px-3 py-1.5 rounded-lg bg-primary/5 border border-primary/10 inline-flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground">ATS Score:</span>
            <span className="text-[11px] font-bold text-primary">{testimonial.scoreJump}</span>
          </div>
        )}

        <div className="flex items-center gap-3 pt-4 border-t border-border/30">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-[11px] font-bold text-purple-100 border border-purple-500/20">
            {testimonial.author.split(" ").map(n => n[0]).join("")}
          </div>
          <div className="flex-1">
            <div className="text-[13px] font-semibold text-foreground">{testimonial.author}</div>
            <div className="text-[11px] text-muted-foreground/60">{testimonial.role} · {testimonial.company}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [paused, setPaused] = useState(false);
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-24 cosmic-bg grid-bg overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10 mb-14">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-abhaya)" }}>
            Wall of <span className="text-primary">Success</span>
        </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">Real professionals, real results. See how JOBRA transformed their careers.</p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute top-0 left-0 bottom-0 w-32 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-32 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        <div
          className="flex gap-5 w-max"
          style={{
            animation: "marquee-scroll 35s linear infinite",
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {doubledTestimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} onHover={setPaused} />
          ))}
        </div>
      </div>
    </section>
  );
}
