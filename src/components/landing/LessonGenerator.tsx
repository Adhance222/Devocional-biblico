"use client";

import React, { useState } from 'react';
import { generatePersonalizedLessonSample } from '@/ai/flows/generate-personalized-lesson-sample';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, BookOpen, Loader2, Star } from 'lucide-react';
import * as Custom from '@/components/ui/custom-card';

export function LessonGenerator() {
  const [age, setAge] = useState<number>(5);
  const [topic, setTopic] = useState<string>('Perdão');
  const [loading, setLoading] = useState(false);
  const [tip, setTip] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generatePersonalizedLessonSample({ childAge: age, topic });
      setTip(result.lessonTip);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-background py-16 px-4 border-t border-primary/10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl text-secondary font-headline">
            Crie sua própria dica de lição personalizada!
          </h2>
          <p className="text-text-muted max-w-xl mx-auto">
            Nossa IA ajuda você a adaptar temas bíblicos para a idade certa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Card de Inputs */}
          <Custom.Card>
            <Custom.Header>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-primary font-headline">
                  <BookOpen className="w-5 h-5" />
                  <span>Parâmetros</span>
                </div>
                <Custom.Badge>INTELIGÊNCIA ARTIFICIAL</Custom.Badge>
              </div>
              <Custom.Description>
                Configure os detalhes para gerar sua sugestão.
              </Custom.Description>
            </Custom.Header>
            <Custom.Body>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-text-muted font-bold">Idade da Criança</Label>
                  <Input 
                    id="age" 
                    type="number" 
                    min={1} 
                    max={18} 
                    value={age} 
                    onChange={(e) => setAge(parseInt(e.target.value))}
                    className="border-primary/20 focus-visible:ring-primary h-12 text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="topic" className="text-text-muted font-bold">Tema Bíblico</Label>
                  <Input 
                    id="topic" 
                    placeholder="Ex: Noé, Oração, Gratidão..." 
                    value={topic} 
                    onChange={(e) => setTopic(e.target.value)}
                    className="border-primary/20 focus-visible:ring-primary h-12 text-lg"
                  />
                </div>
                <Button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold h-14 rounded-xl shadow-lg transition-all active:scale-95"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
                  {loading ? 'GERANDO LIÇÃO...' : 'GERAR DICA PERSONALIZADA'}
                </Button>
              </div>
            </Custom.Body>
          </Custom.Card>

          {/* Card de Resultado */}
          <Custom.Card className={!tip ? 'opacity-90' : ''}>
            <Custom.Header>
              <div className="flex items-center gap-2 text-secondary font-headline">
                <Star className="w-5 h-5 fill-secondary" />
                <span>Resultado</span>
              </div>
              <Custom.Description>
                A sugestão personalizada para sua aula ou devocional.
              </Custom.Description>
            </Custom.Header>
            <Custom.Body className="flex flex-col justify-center min-h-[200px]">
              {tip ? (
                <div className="animate-fade-in-up space-y-4">
                  <Custom.Separator>Sua Lição</Custom.Separator>
                  <div className="bg-primary-light/10 p-4 rounded-lg border border-primary/10">
                    <p className="text-lg leading-relaxed text-text font-medium">
                      {tip}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4 opacity-50">
                  <div className="w-16 h-16 bg-primary-light/20 rounded-full flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-text-muted italic">
                    Preencha os campos ao lado e clique em gerar para ver sua dica aqui...
                  </p>
                </div>
              )}
            </Custom.Body>
          </Custom.Card>
        </div>
      </div>
    </section>
  );
}
