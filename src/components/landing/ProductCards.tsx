import React from 'react';

const cards = [
  {
    title: "Histórias bíblicas estruturadas",
  },
  {
    title: "Devocional de 7 dias para crianças",
  }
];

export function ProductCards() {
  return (
    <section className="bg-background py-16 px-4">
      <div className="max-w-[540px] mx-auto space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
          {cards.map((card, i) => (
            <div 
              key={i} 
              className="bg-background-dark p-6 md:p-8 rounded-lg shadow-card flex items-center justify-center text-center h-48 transition-transform hover:-translate-y-1"
            >
              <h3 className="text-white text-xl md:text-2xl font-headline leading-tight">
                {card.title}
              </h3>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <a href="#download" className="inline-block text-accent font-extrabold text-lg hover:underline transition-all">
            QUERO BAIXAR AGORA!
          </a>
        </div>
      </div>
    </section>
  );
}
