import React from 'react';
import { Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const reviews = [
    {
      name: "Maria Helena",
      role: "Dona de Casa",
      text: "Eu sempre ficava perdida no Natal. Esse ano segui a receita do Peru Suculento e foi um sucesso absoluto! Todos elogiaram.",
      image: "https://picsum.photos/seed/woman1/100/100"
    },
    {
      name: "Fernanda Costa",
      role: "Mãe de 2 filhos",
      text: "A praticidade das receitas me salvou. Consegui fazer uma ceia linda e ainda tive tempo de me arrumar com calma. Recomendo o Pacote Premium!",
      image: "https://picsum.photos/seed/woman2/100/100"
    },
    {
      name: "Roberta Silva",
      role: "Iniciante na Cozinha",
      text: "Nunca tinha cozinhado para tanta gente. O passo a passo é muito claro. Fiz a rabanada recheada e não sobrou nenhuma!",
      image: "https://picsum.photos/seed/woman3/100/100"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-serif text-3xl md:text-4xl font-bold text-stone-800 mb-16">
          Quem comprou, <span className="text-christmas-red">aprovou e amou!</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-stone-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
              <Quote className="absolute top-6 right-6 text-christmas-gold/30 w-10 h-10" />
              <p className="text-stone-600 italic mb-6 relative z-10">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-christmas-red"
                />
                <div>
                  <h4 className="font-bold text-stone-800">{review.name}</h4>
                  <p className="text-xs text-stone-500 uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;