import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function EmailCapture() {
  return (
    <footer id="download" className="bg-primary py-16 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-10">
        <h2 className="text-white text-2xl md:text-3xl leading-tight">
          Baixe gratuitamente e Devocional Kids 7 Dias de Aventura na Bíblia e comece agora a ensinar com mais confiança e propósito.
        </h2>
        
        <form className="space-y-4 md:space-y-0 md:flex md:gap-2 max-w-md mx-auto">
          <Input 
            type="text" 
            placeholder="Nome" 
            className="h-11 bg-white border-none rounded-md placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:border-accent"
            required
          />
          <Input 
            type="email" 
            placeholder="Seu melhor e-mail" 
            className="h-11 bg-white border-none rounded-md placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:border-accent"
            required
          />
          <button type="submit" className="w-full md:w-auto btn-accent whitespace-nowrap !py-0 !h-11 flex items-center justify-center">
            BAIXAR AGORA!
          </button>
        </form>
        
        <div className="pt-8 text-white/60 text-sm">
          <p>© {new Date().getFullYear()} Academia Kids. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
