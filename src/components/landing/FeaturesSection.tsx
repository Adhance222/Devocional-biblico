'use client';

import React from 'react';
import { Check, Gift } from 'lucide-react';
import { FadeInSection } from './FadeInSection';

export function FeaturesSection() {
  return (
    <section className="bg-background-alt py-24 px-4">
      <div className="max-w-5xl mx-auto space-y-16">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl text-center font-headline text-text leading-tight">
            Ensine a fé ao seu filho de maneira leve, divertida e inesquecível
          </h2>
        </FadeInSection>

        <div className="flex justify-center">
          {/* Card Central - Oferta Especial */}
          <FadeInSection direction="up" className="w-full max-w-md">
            <div className="bg-white rounded-[16px] p-6 md:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.08)] relative h-full flex flex-col">
              <div className="absolute top-4 right-4 bg-background-dark text-white rounded-[20px] px-3 py-1 text-xs font-bold">
                7 DIAS
              </div>
              <div className="flex items-center gap-2 mb-4">
                <Gift className="w-5 h-5 text-primary" />
                <span className="text-text-muted font-bold text-sm uppercase">Oferta Especial</span>
              </div>
              <p className="text-text-muted text-xs mb-6">
                Material completo para um aprendizado transformador.
              </p>
              
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-[0.85rem] text-[#999] line-through">R$ 47,00</span>
                <span className="text-3xl md:text-4xl font-headline font-black text-secondary">R$ 9,90</span>
                <span className="text-text-muted/60 text-xs">/único</span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] bg-primary/20 flex-1"></div>
                <span className="text-text-muted font-medium text-[10px] uppercase tracking-wider whitespace-nowrap">O QUE VOCÊ RECEBE</span>
                <div className="h-[1px] bg-primary/20 flex-1"></div>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Atividades Criativas e Educativas</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Guia de Oração para a Família</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Conteúdo Inclusivo (Autismo, TDAH e Dislexia)</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Acesso Vitalício</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Atualizações Gratuitas para Sempre</span>
                </li>
              </ul>

              <div className="pt-2">
                <a href="#checkout" className="w-full inline-block bg-primary text-white font-extrabold uppercase py-4 rounded-md shadow-lg text-center transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0">
                  COMPRE AGORA!
                </a>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
