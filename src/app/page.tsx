import { Hero } from '@/components/landing/Hero';
import { ProductCards } from '@/components/landing/ProductCards';
import { ProductDetail } from '@/components/landing/ProductDetail';
import { CtaSection } from '@/components/landing/CtaSection';
import { LessonGenerator } from '@/components/landing/LessonGenerator';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProductCards />
      <ProductDetail />
      <LessonGenerator />
      <CtaSection />
      <footer className="bg-primary py-8 px-4 text-center">
        <div className="text-white/60 text-sm">
          <p>© {new Date().getFullYear()} Academia Kids. Todos os direitos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
