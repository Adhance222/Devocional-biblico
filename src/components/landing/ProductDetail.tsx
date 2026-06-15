import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProductDetail() {
  const detailImage = PlaceHolderImages.find(img => img.id === 'product-detail');

  return (
    <section className="bg-background py-16 px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        <div className="relative w-full max-w-[280px] aspect-square flex-shrink-0">
          <div className="star-badge">BAIXE GRÁTIS!</div>
          <div className="rounded-lg overflow-hidden shadow-card border-4 border-white h-full relative">
            {detailImage && (
              <Image
                src={detailImage.imageUrl}
                alt={detailImage.description}
                fill
                className="object-cover"
                data-ai-hint={detailImage.imageHint}
              />
            )}
          </div>
        </div>

        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <span className="text-secondary font-extrabold uppercase tracking-widest text-sm">
              DEVOCIONAL GRATUITO
            </span>
            <h2 className="text-2xl md:text-3xl leading-tight">
              Um devocional infantil que vai te ajudar a ensinar com{' '}
              <span className="text-secondary">mais clareza, segurança e criatividade.</span>
            </h2>
          </div>
          
          <div className="space-y-4 text-text-muted text-lg">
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

          <div className="pt-4">
            <a href="#download" className="inline-block btn-accent">
              QUERO BAIXAR AGORA!
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
