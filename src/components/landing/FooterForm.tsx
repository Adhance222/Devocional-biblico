'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { FadeInSection } from './FadeInSection';

export function FooterForm() {
  return (
    <footer id="download" className="bg-[#C97A00] py-24 px-4">
      <div className="max-w-xl mx-auto text-center space-y-12">
        <FadeInSection>
          <h2 className="text-white text-3xl md:text-4xl font-headline leading-tight">
            Onde enviamos seu devocional gratuito?
          </h2>
          
          <form className="space-y-4 max-w-sm mx-auto pt-6" onSubmit={(e) => e.preventDefault()}>
            <Input 
              type="text" 
              placeholder="Seu melhor nome" 
              className="h-14 bg-white border-none rounded-md placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-accent/50 text-lg"
              required
            />
            <Input 
              type="email" 
              placeholder="Seu melhor e-mail" 
              className="h-14 bg-white border-none rounded-md placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-accent/50 text-lg"
              required
            />
            <button type="submit" className="w-full bg-accent text-white font-extrabold uppercase py-4 rounded-md shadow-btn text-md transition-all duration-150 hover:-translate-y-0.5 hover:brightness-90 active:translate-y-0 flex items-center justify-center gap-2">
              ENVIAR MEU DEVOCIONAL GRÁTIS →
            </button>
          </form>
          
          <div className="pt-8 text-white/70 text-xs font-body space-y-1">
            <p>🔒 Seus dados estão seguros. Não enviamos spam.</p>
            <p className="pt-10">© {new Date().getFullYear()} Academia Kids. Todos os direitos reservados.</p>
          </div>
        </FadeInSection>
      </div>
    </footer>
  );
}
