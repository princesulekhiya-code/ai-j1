"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";

const faqs = [
  {
    q: "What is an ATS and why does it matter?",
    a: "An Applicant Tracking System (ATS) is software used by 98% of Fortune 500 companies to filter resumes before a human ever sees them. If your resume isn't ATS-friendly, it gets rejected automatically — no matter how qualified you are. JOBRA ensures your resume passes these filters.",
  },
  {
    q: "How does the AI resume analysis work?",
    a: "Upload your resume (PDF or DOCX), and our AI engine scans it for ATS compatibility, keyword density, formatting issues, and section structure. You get a detailed score breakdown across Format, Skills, Experience, and Education — plus actionable suggestions to improve.",
  },
  {
    q: "Is my data safe and private?",
    a: "Absolutely. All uploads are encrypted with 256-bit SSL. Your resume data is auto-deleted from our servers within 24 hours. We never share your information with third parties or use it for training purposes.",
  },
  {
    q: "What's the difference between General, Role, and JD analysis?",
    a: "General Analysis checks overall ATS formatting and structure. Role-based Analysis matches your resume against a specific job title's requirements. JD Analysis does a deep-dive comparison against a specific job description you paste in — giving the most accurate match score.",
  },
  {
    q: "How does the AI resume improvement work?",
    a: "After analysis, click 'Upgrade Your Resume' and our AI rewrites your content — adding quantified achievements, industry keywords, action verbs, and proper formatting. The improved version is automatically loaded into our resume builder with 22 professional templates.",
  },
  {
    q: "Can I use JOBRA for free?",
    a: "Yes! The free plan includes 3 resume scans per month with general ATS scoring, 1 resume template, and PDF export. Upgrade to Pro for unlimited scans, all templates, AI improvement, role-specific analysis, and interview prep.",
  },
  {
    q: "What file formats are supported?",
    a: "We support PDF, DOC, and DOCX files up to 10MB. For best results, we recommend uploading in PDF format. Our resume builder exports in both PDF and DOCX formats.",
  },
  {
    q: "How accurate is the ATS score?",
    a: "Our AI has been trained on data from major ATS systems including Workday, Greenhouse, Lever, Taleo, and iCIMS. We maintain 99% accuracy in predicting ATS pass rates, validated against 12,000+ real resume submissions.",
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={`border rounded-xl transition-all duration-300 ${
        isOpen
          ? "bg-card border-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.04)]"
          : "bg-card/30 border-border/50 hover:border-border hover:bg-card/50"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <div className="flex items-start gap-3">
          <HelpCircle
            className={`w-4 h-4 mt-0.5 shrink-0 transition-colors duration-300 ${
              isOpen ? "text-primary" : "text-muted-foreground/40"
            }`}
          />
          <span
            className={`text-[14px] font-semibold transition-colors duration-300 ${
              isOpen ? "text-foreground" : "text-foreground/80"
            }`}
          >
            {faq.q}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="px-5 pb-5 pl-12 text-[13px] text-muted-foreground leading-relaxed">
          {faq.a}
        </p>
      </div>
    </div>
  );
}

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 cosmic-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
              FAQ
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight"
            style={{ fontFamily: "var(--font-abhaya)" }}
          >
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-primary via-purple-400 to-purple-300 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed">
            Everything you need to know about JOBRA and how it works.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-[13px] text-muted-foreground">
            Still have questions?{" "}
            <a
              href="mailto:support@jobra.ai"
              className="text-primary font-semibold hover:underline"
            >
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
