import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function CtaSection() {
  const ctaImage = PlaceHolderImages.find(img => img.id === 'cta-adventure');

  return (
    <section className="bg-background-alt py-16 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <h2 className="text-2xl md:text-3xl leading-tight">
          Baixe gratuitamente e <span className="text-secondary">Devocional Kids 7 Dias de Aventura na Bíblia</span> e comece agora a ensinar com mais confiança e propósito.
        </h2>

        {ctaImage && (
          <div className="relative w-full max-w-[300px] mx-auto h-[140px]">
            <Image
              src={ctaImage.imageUrl}
              alt={ctaImage.description}
              fill
              className="object-contain"
              data-ai-hint={ctaImage.imageHint}
            />
          </div>
        )}

        <p className="text-text-muted text-lg">
          O guia completo para transformar o aprendizado bíblico em uma jornada de descobertas e fé.
        </p>

        <div className="pt-4">
          <a href="#download" className="inline-block btn-accent">
            QUERO BAIXAR AGORA!
          </a>
        </div>
      </div>
    </section>
  );
}
