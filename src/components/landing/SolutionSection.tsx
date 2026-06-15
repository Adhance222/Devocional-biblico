'use client';

import React from 'react';
import Image from 'next/image';
import { FadeInSection } from './FadeInSection';
import { Star } from 'lucide-react';

export function SolutionSection() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20">
        
        {/* Imagem com Badge */}
        <div className="relative w-full max-w-[320px] md:w-1/2 flex-shrink-0">
          <FadeInSection direction="left">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card border-4 border-white">
              <Image 
                src="https://picsum.photos/seed/solution/600/750" 
                alt="Devocional Infantil"
                fill
                className="object-cover"
                data-ai-hint="bible children"
              />
              {/* Badge Estrela */}
              <div className="absolute -top-6 -right-6 bg-primary-light text-text font-headline text-[10px] md:text-xs p-5 z-10 flex items-center justify-center text-center shadow-lg"
                   style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}>
                BAIXE<br/>GRÁTIS!
              </div>
            </div>
          </FadeInSection>
        </div>

        {/* Texto Solução */}
        <div className="flex-1 space-y-8 text-center md:text-left">
          <FadeInSection direction="right">
            <div className="space-y-4">
              <span className="text-secondary font-extrabold uppercase tracking-[0.15em] text-sm block">
                DEVOCIONAL GRATUITO
              </span>
              <h2 className="text-3xl md:text-4xl font-headline text-text leading-tight">
                Um devocional infantil que vai te ajudar a ensinar com{' '}
                <span className="text-secondary">mais clareza, segurança e criatividade.</span>
              </h2>
            </div>
            
            <div className="space-y-4 text-text-muted text-lg font-body">
              <p>
                Com linguagem simples e atividades práticas, nosso material conecta as verdades bíblicas ao dia a dia da criança de forma inesquecível.
              </p>
              <p>
                Ideal para pais e professores que buscam um guia prático para momentos de reflexão e oração.
              </p>
              <p>
                Recursos visuais e temas relevantes que captam a atenção até dos pequenos mais agitados.
              </p>
            </div>

            <div className="pt-6">
              <a href="#download" className="inline-block bg-accent text-white font-extrabold uppercase py-4 px-10 rounded-md shadow-btn transition-all duration-150 hover:-translate-y-0.5 hover:brightness-90 active:translate-y-0">
                QUERO BAIXAR AGORA!
              </a>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
