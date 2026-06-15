'use client';

import React from 'react';
import { FadeInSection } from './FadeInSection';

const testimonials = [
  {
    text: '"Minha filha de 6 anos pediu para fazer o devocional antes de dormir todos os dias! Nunca vi ela tão animada com a Bíblia."',
    author: 'Ana Paula, mãe de 2 filhos'
  },
  {
    text: '"Uso na escola dominical toda semana. As crianças adoram as atividades e os pais percebem a diferença em casa."',
    author: 'Pastor Ricardo, professor de escola dominical'
  },
  {
    text: '"Finalmente um material que fala a língua das crianças. Simples, bonito e cheio de propósito."',
    author: 'Fernanda, professora cristã'
  }
];

export function TestimonialsSection() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-16">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl text-center font-headline text-text leading-tight">
            Veja o que estão dizendo
          </h2>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <FadeInSection key={index} delay={index * 150}>
              <div className="bg-white rounded-[12px] p-8 shadow-sm h-full flex flex-col gap-4 text-center md:text-left transition-transform hover:-translate-y-1">
                <div className="flex justify-center md:justify-start gap-1 text-[#F5C842]">
                  {Array(5).fill(0).map((_, i) => (
                    <span key={i} className="text-xl">★</span>
                  ))}
                </div>
                <p className="font-body text-[0.95rem] text-text-muted italic leading-relaxed flex-1">
                  {t.text}
                </p>
                <p className="font-body font-extrabold text-[0.85rem] text-text">
                  — {t.author}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
