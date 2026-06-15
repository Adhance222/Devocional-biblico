'use client';

import React from 'react';
import { FadeInSection } from './FadeInSection';

export function TestimonialsSection() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <div className="text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-headline text-text leading-tight">
              Veja o que estão dizendo
            </h2>
            
            <div className="flex justify-center">
              <div className="relative w-full max-w-2xl aspect-[1200/300]">
                <img 
                  src="https://i.postimg.cc/G3PSXSWd/Chat-GPT-Image-14-de-jun-de-2026-23-24-14.png" 
                  alt="Avaliações Academia Kids"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
