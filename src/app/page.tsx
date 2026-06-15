import { Hero } from '@/components/landing/Hero';
import { PainSection } from '@/components/landing/PainSection';
import { SolutionSection } from '@/components/landing/SolutionSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { CtaFinalSection } from '@/components/landing/CtaFinalSection';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Hero />
      <PainSection />
      <SolutionSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CtaFinalSection />
      
      {/* Rodapé Simples */}
      <footer className="bg-primary-dark py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-white/70 text-sm font-body">
            © {new Date().getFullYear()} Academia Kids. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
