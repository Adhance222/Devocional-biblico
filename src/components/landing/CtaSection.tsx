import React from 'react';
import * as Custom from '@/components/ui/custom-card';
import { Check, Gift } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="bg-background-alt py-16 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-12">
        
        {/* Container de Cards Modernos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          
          {/* Card 1: Oferta */}
          <Custom.Card className="text-left md:col-span-2 max-w-md mx-auto">
            <Custom.Header>
              <div className="flex items-center justify-between mb-2">
                <Custom.PlanName>
                  <Gift className="text-primary" />
                  <span>Oferta Especial</span>
                </Custom.PlanName>
                <Custom.Badge>7 DIAS</Custom.Badge>
              </div>
              <Custom.Description>
                Material completo para um aprendizado transformador.
              </Custom.Description>
            </Custom.Header>
            <Custom.Body>
              <Custom.Price>
                <Custom.OriginalPrice>R$ 47,00</Custom.OriginalPrice>
                <Custom.MainPrice>R$ 9,90</Custom.MainPrice>
                <Custom.Period>/único</Custom.Period>
              </Custom.Price>
              
              <Custom.Separator>O que você recebe</Custom.Separator>
              
              <Custom.List>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Atividades Criativas e Educativas</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Guia de Oração para a Família</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Conteúdo Inclusivo (Autismo, TDAH e Dislexia)</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Acesso Vitalício</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Atualizações Gratuitas para Sempre</span>
                </Custom.ListItem>
              </Custom.List>
            </Custom.Body>
          </Custom.Card>

        </div>

        <div className="space-y-6 max-w-2xl">
          <h2 className="text-2xl md:text-3xl leading-tight">
            Baixe o <span className="text-secondary">Devocional Kids 7 Dias de Aventura na Bíblia</span> e comece agora a ensinar com mais confiança e propósito.
          </h2>

          <div className="pt-4">
            <a href="#download" className="inline-block btn-accent">
              QUERO ADQUIRIR AGORA!
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
