"use client";

import { Scan, TrendingUp, Briefcase, Target, FileText, BarChart3, ArrowUpRight } from "lucide-react";

const features = [
  { icon: Scan, title: "Resume Scan", description: "Upload your resume and our AI will parse through, identifying key qualifications and providing insights.", num: "01" },
  { icon: TrendingUp, title: "Career Trajectory", description: "Get tailored career suggestions based on current skills and industry trends.", num: "02" },
  { icon: Target, title: "Smart Matching", description: "Understand where your career could lead, get pathways curated from market data.", num: "03" },
  { icon: Briefcase, title: "Job Compatibility", description: "Match your skills with job listings, see compatibility scores for various roles.", num: "04" },
  { icon: FileText, title: "Resume Builder", description: "Build a compelling resume. Let our AI help you craft impactful professional documents.", num: "05" },
  { icon: BarChart3, title: "Industry Analytics", description: "Stay informed about industry trends, explore which sectors are hiring and growing.", num: "06" },
];

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16 max-w-xl">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-300">
              Powerful Tools
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Feature of
            <span className="text-gold-300"> JOBRA</span>
          </h2>
          <p className="text-[15px] text-zinc-400 leading-relaxed">
            Explore JOBRA&apos;s features to enhance your career journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl p-6 cursor-pointer transition-all duration-300
                         bg-zinc-900/50 border border-zinc-800/60
                         hover:bg-zinc-800/50 hover:border-gold-500/20 hover:-translate-y-1
                         hover:shadow-[0_8px_40px_rgba(212,175,55,0.04)]"
            >
              <span className="absolute top-5 right-5 text-[11px] font-mono text-zinc-700 group-hover:text-gold-500/50 transition-colors duration-300">
                {feature.num}
              </span>

              <div className="w-12 h-12 rounded-xl bg-gold-500/[0.07] border border-gold-500/10 flex items-center justify-center mb-5 group-hover:bg-gold-500/[0.12] group-hover:border-gold-500/20 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.08)] transition-all duration-300">
                <feature.icon className="w-5 h-5 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
              </div>

              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-[15px] font-semibold text-white group-hover:text-gold-50 transition-colors duration-300">
                  {feature.title}
                </h3>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-700 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-gold-300 transition-all duration-300" />
              </div>

              <p className="text-[13px] text-zinc-500 leading-[1.7] group-hover:text-zinc-400 transition-colors duration-300">
                {feature.description}
              </p>

              <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-gold-500/0 to-transparent group-hover:via-gold-500/20 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
