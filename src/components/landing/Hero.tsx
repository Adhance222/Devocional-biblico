'use client';

import React from 'react';
import Image from 'next/image';

export function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('oferta');
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-4 overflow-hidden min-h-[600px] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://i.postimg.cc/rwcNHVLc/Chat-GPT-Image-14-de-jun-de-2026-21-40-16.png"
          alt="Background Hero Academia Kids"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-white text-3xl md:text-5xl lg:text-6xl drop-shadow-md leading-tight font-headline">
          Ensinar a Bíblia ao seu filho é mais divertido e fácil do que parece!
        </h1>
        <p className="text-white/95 text-lg md:text-xl max-w-2xl mx-auto font-body drop-shadow-sm">
          Ensine seu filho de forma leve e divertida! Com atividades e brincadeiras educativas, você terá mais clareza, segurança e criatividade para transmitir valores e ensinamentos importantes.
        </p>
        
        <div className="pt-6">
          <a 
            href="#oferta" 
            onClick={handleScroll}
            className="inline-block bg-accent text-white font-extrabold uppercase py-5 px-10 rounded-md shadow-2xl text-lg transition-all duration-150 hover:-translate-y-1 hover:brightness-110 active:translate-y-0"
          >
            Baixe agora e comece hoje mesmo!
          </a>
        </div>
      </div>
    </section>
  );
}
