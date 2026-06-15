import React from 'react';
import * as Custom from '@/components/ui/custom-card';
import { Check, Gift, Star } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="bg-background-alt py-16 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-12">
        
        {/* Container de Cards Modernos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          
          {/* Card 1: Oferta Grátis */}
          <Custom.Card className="text-left">
            <Custom.Header>
              <div className="flex items-center justify-between mb-2">
                <Custom.PlanName>
                  <Gift className="text-primary" />
                  <span>Oferta Especial</span>
                </Custom.PlanName>
                <Custom.Badge>7 DIAS</Custom.Badge>
              </div>
              <Custom.Description>
                Material completo para uma semana de aprendizado transformador.
              </Custom.Description>
            </Custom.Header>
            <Custom.Body>
              <Custom.Price>
                <Custom.OriginalPrice>R$ 47,00</Custom.OriginalPrice>
                <Custom.MainPrice>GRÁTIS</Custom.MainPrice>
                <Custom.Period>/único</Custom.Period>
              </Custom.Price>
              
              <Custom.Separator>O que você recebe</Custom.Separator>
              
              <Custom.List>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>7 Histórias Bíblicas Ilustradas</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Atividades para Colorir e Criar</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Guia de Oração para a Família</span>
                </Custom.ListItem>
              </Custom.List>
            </Custom.Body>
          </Custom.Card>

          {/* Card 2: Bônus Exclusivo */}
          <Custom.Card className="text-left border-secondary/30">
            <Custom.Header className="bg-secondary/10">
              <div className="flex items-center justify-between mb-2">
                <Custom.PlanName>
                  <Star className="text-secondary" />
                  <span className="text-secondary">Bônus Exclusivo</span>
                </Custom.PlanName>
                <Custom.Badge className="border-secondary/20 text-secondary">PDF</Custom.Badge>
              </div>
              <Custom.Description>
                Guia prático para pais: Como criar um altar familiar divertido.
              </Custom.Description>
            </Custom.Header>
            <Custom.Body>
              <Custom.Price>
                <Custom.OriginalPrice>R$ 29,00</Custom.OriginalPrice>
                <Custom.MainPrice className="text-secondary">GRÁTIS</Custom.MainPrice>
                <Custom.Period>/incluso</Custom.Period>
              </Custom.Price>
              
              <Custom.Separator>Vantagens do Guia</Custom.Separator>
              
              <Custom.List>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Passo a passo para começar</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Dicas para lidar com a agitação</span>
                </Custom.ListItem>
                <Custom.ListItem>
                  <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Sugestões de cânticos e louvores</span>
                </Custom.ListItem>
              </Custom.List>
            </Custom.Body>
          </Custom.Card>

        </div>

        <div className="space-y-6 max-w-2xl">
          <h2 className="text-2xl md:text-3xl leading-tight">
            Baixe gratuitamente o <span className="text-secondary">Devocional Kids 7 Dias de Aventura na Bíblia</span> e comece agora a ensinar com mais confiança e propósito.
          </h2>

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
