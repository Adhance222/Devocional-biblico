import React from 'react';

export function CtaSection() {
  return (
    <section className="bg-background-alt py-16 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <h2 className="text-2xl md:text-3xl leading-tight">
          Baixe gratuitamente e <span className="text-secondary">Devocional Kids 7 Dias de Aventura na Bíblia</span> e comece agora a ensinar com mais confiança e propósito.
        </h2>

        <div className="pt-4">
          <a href="#download" className="inline-block btn-accent">
            QUERO BAIXAR AGORA!
          </a>
        </div>
      </div>
    </section>
  );
}
