"use client";

import React, { useState } from 'react';
import { generatePersonalizedLessonSample } from '@/ai/flows/generate-personalized-lesson-sample';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, BookOpen, Loader2 } from 'lucide-react';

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
        <div className="text-center mb-10 space-y-4">
          <h2 className="text-2xl md:text-3xl text-secondary">
            Crie sua própria dica de lição personalizada!
          </h2>
          <p className="text-text-muted">Nossa IA ajuda você a adaptar temas bíblicos para a idade certa.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Card className="border-none shadow-card bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-primary">
                <BookOpen className="w-5 h-5" /> Parâmetros da Lição
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="age">Idade da Criança</Label>
                <Input 
                  id="age" 
                  type="number" 
                  min={1} 
                  max={18} 
                  value={age} 
                  onChange={(e) => setAge(parseInt(e.target.value))}
                  className="border-primary/20 focus-visible:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="topic">Tema Bíblico</Label>
                <Input 
                  id="topic" 
                  placeholder="Ex: Noé, Oração, Gratidão..." 
                  value={topic} 
                  onChange={(e) => setTopic(e.target.value)}
                  className="border-primary/20 focus-visible:ring-primary"
                />
              </div>
              <Button 
                onClick={handleGenerate} 
                disabled={loading}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold h-12"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {loading ? 'Gerando...' : 'Gerar Dica Personalizada'}
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {tip ? (
              <div className="bg-primary-light/20 p-6 rounded-lg border-2 border-dashed border-primary/30 min-h-[200px] flex flex-col justify-center animate-fade-in-up">
                <p className="font-headline text-secondary mb-2">Dica sugerida:</p>
                <p className="text-lg leading-relaxed">{tip}</p>
              </div>
            ) : (
              <div className="bg-background-alt p-6 rounded-lg border-2 border-dashed border-black/5 min-h-[200px] flex flex-col items-center justify-center text-center opacity-60">
                <p className="text-sm">A dica aparecerá aqui...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
