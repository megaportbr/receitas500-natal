import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const BenefitsSection: React.FC = () => {
  const benefits = [
    "Economize horas de planejamento com tudo organizado.",
    "Receitas testadas e aprovadas (sem surpresas desagradáveis).",
    "Opções para todos os bolsos: do econômico ao luxuoso.",
    "Passo a passo didático: ideal até para quem não sabe cozinhar.",
    "Impressione a sogra, os tios e todos os convidados.",
    "Tenha acesso imediato no seu celular, tablet ou computador."
  ];

  return (
    <section className="py-20 bg-christmas-darkRed text-white">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">
          Por que este livro digital é essencial para o seu Natal?
        </h2>

        <div className="grid md:grid-cols-2 gap-6 text-left">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-colors">
              <CheckCircle2 className="w-6 h-6 text-yellow-400 shrink-0 mt-1" />
              <p className="text-lg font-medium">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;