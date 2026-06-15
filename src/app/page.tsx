import { Hero } from '@/components/landing/Hero';
import { PainSection } from '@/components/landing/PainSection';
import { SolutionSection } from '@/components/landing/SolutionSection';
import { SeparatorImage } from '@/components/landing/SeparatorImage';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { CtaFinalSection } from '@/components/landing/CtaFinalSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <PainSection />
      <SolutionSection />
      <SeparatorImage />
      <FeaturesSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaFinalSection />
      
      <footer className="bg-primary py-8 px-4 text-center">
        <div className="text-white/60 text-sm">
          <p>© {new Date().getFullYear()} Academia Kids. Todos os direitos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
