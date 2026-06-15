'use client';

import React from 'react';
import { FadeInSection } from './FadeInSection';

export function CtaFinalSection() {
  return (
    <section className="bg-primary py-24 px-4 text-center">
      <div className="max-w-4xl mx-auto space-y-10">
        <FadeInSection>
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-headline leading-tight">
            Baixe gratuitamente o{' '}
            <span className="underline decoration-white underline-offset-8">Devocional Kids 7 Dias de Aventura na Bíblia</span>{' '}
            e comece agora a ensinar com mais confiança e propósito.
          </h2>
          
          <p className="text-white/80 text-lg md:text-xl font-body pt-4">
            100% gratuito. Sem cartão de crédito. Acesso imediato.
          </p>
          
          <div className="pt-8">
            <a href="#download" className="inline-block bg-accent text-white font-extrabold uppercase py-5 px-12 rounded-md shadow-2xl text-lg transition-all duration-150 hover:-translate-y-1 hover:brightness-90 active:translate-y-0 scale-110">
              QUERO BAIXAR AGORA!
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
