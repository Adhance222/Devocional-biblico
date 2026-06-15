import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-illustration');

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-4 overflow-hidden bg-gradient-to-b from-[#E8920A] to-[#C07008]">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-white text-3xl md:text-5xl lg:text-6xl drop-shadow-md leading-tight">
          Ensinar a Bíblia ao seu filho é mais divertido e fácil do que parece!
        </h1>
        <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto font-body">
          Ensine seu filho de forma leve e divertida! Com atividades e brincadeiras educativas, você terá mais clareza, segurança e criatividade para transmitir valores e ensinamentos importantes.
        </p>
        
        <div className="pt-4">
          <a href="#download" className="inline-block btn-accent">
            CLIQUE AQUI E BAIXE AGORA!
          </a>
        </div>

        {heroImage && (
          <div className="relative mt-12 w-full max-w-lg mx-auto h-[220px] md:h-[300px] animate-fade-in-up">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-contain"
              data-ai-hint={heroImage.imageHint}
            />
          </div>
        )}
      </div>
    </section>
  );
}
