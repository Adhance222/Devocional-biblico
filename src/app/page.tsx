import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { ProductCards } from '@/components/landing/ProductCards';
import { ProductDetail } from '@/components/landing/ProductDetail';
import { CtaSection } from '@/components/landing/CtaSection';
import { LessonGenerator } from '@/components/landing/LessonGenerator';
import { EmailCapture } from '@/components/landing/EmailCapture';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProductCards />
      <ProductDetail />
      <LessonGenerator />
      <CtaSection />
      <EmailCapture />
    </main>
  );
}
