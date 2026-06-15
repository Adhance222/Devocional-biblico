'use client';

import React from 'react';
import Image from 'next/image';
import { FadeInSection } from './FadeInSection';

export function SeparatorImage() {
  return (
    <section className="w-full bg-background overflow-hidden py-4">
      <FadeInSection>
        <div className="relative w-full aspect-[16/8] md:aspect-[16/6] lg:aspect-[21/7]">
          <Image 
            src="https://i.postimg.cc/Px91thpb/E809494F-2A4A-4A21-81F6-C51514D6DA59.png" 
            alt="Destaque Academia Kids"
            fill
            className="object-contain md:object-cover"
            priority
          />
        </div>
      </FadeInSection>
    </section>
  );
}
