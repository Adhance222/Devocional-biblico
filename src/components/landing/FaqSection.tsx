'use client';

import React, { useState } from 'react';
import { FadeInSection } from './FadeInSection';

const faqs = [
  {
    question: "Como recebo o material após o download?",
    answer: "Imediatamente após preencher seus dados, você receberá um e-mail com o link de acesso direto ao material. Certifique-se de verificar sua caixa de entrada e também a pasta de spam ou promoções."
  },
  {
    question: "Funciona para qual faixa etária?",
    answer: "O material foi desenvolvido para crianças de 4 a 12 anos. As histórias e atividades são adaptadas para linguagem simples e visual atrativo, funcionando tanto para os menores (com ajuda dos pais) quanto para os maiores de forma mais independente."
  },
  {
    question: "Preciso ter experiência para aplicar o conteúdo?",
    answer: "Não! O material foi criado justamente para pais e professores que se sentem inseguros sobre como ensinar a Bíblia. Cada dia vem com roteiro passo a passo, perguntas prontas para conversar com a criança e atividades já explicadas. É só seguir e aproveitar."
  },
  {
    question: "Posso usar na escola dominical ou só em casa?",
    answer: (
      <div className="space-y-2">
        <p>Os dois! O devocional é perfeito para:</p>
        <ul className="space-y-1 pl-1">
          <li>Momentos devocionais em família (manhã ou noite)</li>
          <li>Escola dominical e classes bíblicas infantis</li>
          <li>Salas de aula de escolas cristãs</li>
          <li>Grupos de crianças em igrejas e ministérios</li>
        </ul>
        <p className="pt-2">Você pode imprimir quantas cópias precisar para seu uso pessoal e ministerial.</p>
      </div>
    )
  },
  {
    question: "Tem garantia? E se eu não gostar?",
    answer: "Sim! Oferecemos garantia incondicional de 7 dias. Mesmo sendo um material gratuito, queremos que você tenha a melhor experiência. Se por qualquer motivo você não ficar satisfeito com a qualidade, sinta-se à vontade para nos dar seu feedback para melhorarmos cada vez mais."
  },
  {
    question: "Vou receber atualizações futuras do material?",
    answer: "Sim! Ao baixar o material hoje, você entra para nossa lista VIP e receberá notificações sobre novos conteúdos, melhorias e materiais complementares diretamente no seu e-mail."
  }
];

export function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-[600px] mx-auto">
        <FadeInSection>
          <div className="text-center mb-12 space-y-4">
            <span className="block text-secondary font-extrabold uppercase tracking-[0.15em] text-sm">
              TIRE SUAS DÚVIDAS
            </span>
            <h2 className="text-3xl md:text-4xl font-headline text-text leading-tight">
              Perguntas Frequentes
            </h2>
            <p className="text-text-muted font-body text-lg">
              Respondemos tudo para você baixar com total segurança.
            </p>
          </div>

          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-[#E8D9B8] overflow-hidden">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center py-6 text-left transition-all group"
                >
                  <span className="font-body text-lg font-extrabold text-text pr-4 leading-tight">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 min-w-[32px] rounded-full flex items-center justify-center text-white text-xl font-headline transition-all duration-300 shadow-md ${activeIndex === index ? 'bg-accent rotate-45' : 'bg-primary'}`}>
                    +
                  </div>
                </button>
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${activeIndex === index ? 'max-h-[600px] opacity-100 pb-8' : 'max-h-0 opacity-0'}`}
                >
                  <div className="text-text-muted font-body text-[1rem] leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bloco de Garantia */}
          <div className="mt-20 bg-white rounded-2xl border-2 border-dashed border-[#27AE60] p-8 md:p-10 max-w-[480px] mx-auto text-center shadow-lg transition-transform hover:scale-[1.02]">
            <div className="text-6xl mb-6">🛡️</div>
            <h3 className="text-text font-headline text-2xl mb-4 leading-tight">
              Garantia Incondicional de 7 Dias
            </h3>
            <p className="text-text-muted font-body text-[0.95rem] mb-6 leading-relaxed">
              Se você não ficar 100% satisfeito com o material, sua confiança vale mais do que qualquer coisa. Oferecemos suporte total para garantir que você e seu filho tenham a melhor experiência de aprendizado.
            </p>
            <p className="text-[#27AE60] font-body text-[0.85rem] font-black uppercase tracking-wider flex items-center justify-center gap-2">
              <span className="text-lg">✓</span> Satisfação garantida
            </p>
          </div>
        </FadeInSection>
      </div>

      <style jsx global>{`
        .faq-answer ul {
          list-style: none;
          padding: 0;
          margin: 8px 0;
        }
        .faq-answer ul li {
          display: flex;
          gap: 8px;
          align-items: flex-start;
        }
        .faq-answer ul li::before {
          content: "✓";
          color: #27AE60;
          font-weight: 900;
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
}
