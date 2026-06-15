'use client';

import React from 'react';
import Image from 'next/image';
import { FadeInSection } from './FadeInSection';

export function SeparatorImage() {
  return (
    <section className="w-full bg-background overflow-hidden">
      <FadeInSection>
        <div className="relative w-full aspect-[16/6] md:aspect-[21/7] lg:aspect-[32/8]">
          <Image 
            src="https://i.postimg.cc/R0TtnK3R/Captura-de-tela-2026-06-14-224017.png" 
            alt="Destaque Academia Kids"
            fill
            className="object-cover"
            priority
          />
        </div>
      </FadeInSection>
    </section>
  );
}
