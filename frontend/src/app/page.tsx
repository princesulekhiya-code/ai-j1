import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TrustedBySection } from "@/components/TrustedBySection";
import { ScoreSection } from "@/components/ScoreSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { TemplateShowcase } from "@/components/TemplateShowcase";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PricingSection } from "@/components/PricingSection";
import { FAQSection } from "@/components/FAQSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { CTASection } from "@/components/CTASection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <div id="about">
          <ScoreSection />
        </div>
        <TrustedBySection />
        <ScrollReveal>
          <HowItWorksSection />
        </ScrollReveal>
        <ScrollReveal>
          <BeforeAfterSection />
        </ScrollReveal>
        <ScrollReveal>
          <div id="features">
            <FeaturesSection />
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <TemplateShowcase />
        </ScrollReveal>
        <ScrollReveal>
          <div id="testimonials">
            <TestimonialsSection />
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div id="pricing">
            <PricingSection />
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <FAQSection />
        </ScrollReveal>
        <ScrollReveal>
          <CTASection />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
