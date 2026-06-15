'use client';

import React from 'react';
import { FadeInSection } from './FadeInSection';

const pains = [
  {
    emoji: '😟',
    text: 'Não sabe por onde começar para ensinar a Bíblia de forma que a criança realmente entenda?'
  },
  {
    emoji: '😴',
    text: 'A criança se distrai ou fica entediada no meio da lição bíblica?'
  },
  {
    emoji: '😰',
    text: 'Sente insegurança se está ensinando da forma certa ou no nível certo para a idade?'
  }
];

export function PainSection() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl text-center font-headline text-text leading-tight">
            Você já se sentiu assim?
          </h2>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pains.map((pain, index) => (
            <FadeInSection key={index} delay={index * 100}>
              <div className="bg-white rounded-[12px] border-l-4 border-accent p-6 shadow-sm h-full flex flex-col gap-4">
                <span className="text-[2rem] leading-none">{pain.emoji}</span>
                <p className="font-body text-[0.9rem] text-text-muted leading-relaxed">
                  {pain.text}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
