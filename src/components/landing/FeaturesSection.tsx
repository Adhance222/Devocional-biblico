'use client';

import React from 'react';
import { Check, Gift, Star } from 'lucide-react';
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card Esquerdo - Oferta Especial */}
          <FadeInSection direction="left">
            <div className="bg-white rounded-[16px] p-6 md:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.08)] relative h-full flex flex-col">
              <div className="absolute top-4 right-4 bg-background-dark text-white rounded-[20px] px-3 py-1 text-xs font-bold">
                7 DIAS
              </div>
              <div className="flex items-center gap-2 mb-4">
                <Gift className="w-5 h-5 text-primary" />
                <span className="text-text-muted font-bold text-sm uppercase">Oferta Especial</span>
              </div>
              <p className="text-text-muted text-xs mb-6">
                Material completo para uma semana de aprendizado transformador.
              </p>
              
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-[0.85rem] text-[#999] line-through">R$ 47,00</span>
                <span className="text-3xl md:text-4xl font-headline font-black text-secondary">GRÁTIS</span>
                <span className="text-text-muted/60 text-xs">/único</span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] bg-primary/20 flex-1"></div>
                <span className="text-text-muted font-medium text-[10px] uppercase tracking-wider whitespace-nowrap">O QUE VOCÊ RECEBE</span>
                <div className="h-[1px] bg-primary/20 flex-1"></div>
              </div>

              <ul className="space-y-4 flex-1">
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>7 Histórias Bíblicas Ilustradas</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Atividades para Colorir e Criar</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Guia de Oração para a Família</span>
                </li>
              </ul>
            </div>
          </FadeInSection>

          {/* Card Direito - Bônus Exclusivo */}
          <FadeInSection direction="right">
            <div className="bg-white rounded-[16px] p-6 md:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.08)] relative h-full flex flex-col">
              <div className="absolute top-4 right-4 bg-background-dark text-white rounded-[20px] px-3 py-1 text-xs font-bold">
                PDF
              </div>
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-secondary" />
                <span className="text-text-muted font-bold text-sm uppercase">Bônus Exclusivo</span>
              </div>
              <p className="text-text-muted text-xs mb-6">
                Guia prático para pais: Como criar um altar familiar divertido.
              </p>
              
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-[0.85rem] text-[#999] line-through">R$ 29,00</span>
                <span className="text-3xl md:text-4xl font-headline font-black text-secondary">GRÁTIS</span>
                <span className="text-text-muted/60 text-xs">/incluso</span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] bg-primary/20 flex-1"></div>
                <span className="text-text-muted font-medium text-[10px] uppercase tracking-wider whitespace-nowrap">VANTAGENS DO GUIA</span>
                <div className="h-[1px] bg-primary/20 flex-1"></div>
              </div>

              <ul className="space-y-4 flex-1">
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Passo a passo para começar</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Dicas para lidar com a agitação</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-muted">
                  <Check className="w-5 h-5 text-[#27AE60] font-bold shrink-0" />
                  <span>Sugestões de cânticos e louvores</span>
                </li>
              </ul>
            </div>
          </FadeInSection>

        </div>
      </div>
    </section>
  );
}
