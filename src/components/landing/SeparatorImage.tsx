'use client';

import React from 'react';
import { FadeInSection } from './FadeInSection';

export function SeparatorImage() {
  return (
    <section className="w-full bg-background overflow-hidden">
      <FadeInSection>
        <div className="w-full">
          {/* Usando uma tag img padrão com h-auto para garantir que a proporção original seja mantida sem cortes */}
          <img 
            src="https://i.postimg.cc/Px91thpb/E809494F-2A4A-4A21-81F6-C51514D6DA59.png" 
            alt="Destaque Academia Kids"
            className="w-full h-auto block"
            loading="lazy"
          />
        </div>
      </FadeInSection>
    </section>
  );
}
