import { Hero } from '@/components/landing/Hero';
import { PainSection } from '@/components/landing/PainSection';
import { SolutionSection } from '@/components/landing/SolutionSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { CtaFinalSection } from '@/components/landing/CtaFinalSection';
import { FooterForm } from '@/components/landing/FooterForm';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Hero />
      <PainSection />
      <SolutionSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CtaFinalSection />
      <FooterForm />
    </main>
  );
}
