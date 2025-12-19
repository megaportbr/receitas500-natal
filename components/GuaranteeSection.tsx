import React from 'react';
import { ShieldCheck } from 'lucide-react';

const GuaranteeSection: React.FC = () => {
  return (
    <section className="py-16 bg-stone-100 border-t border-stone-200">
      <div className="container mx-auto px-4 flex flex-col items-center text-center max-w-3xl">
        <ShieldCheck className="w-20 h-20 text-christmas-green mb-6" />
        <h2 className="font-serif text-3xl font-bold text-stone-800 mb-4">
          Garantia Incondicional de 7 Dias
        </h2>
        <p className="text-stone-600 mb-8 leading-relaxed">
          Estamos tão confiantes que você vai amar as receitas que assumimos todo o risco. Se por qualquer motivo você não gostar do conteúdo, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
        </p>
        
        <div className="bg-white px-8 py-10 rounded-2xl shadow-lg w-full border border-stone-200">
          <h3 className="font-serif text-2xl font-bold text-christmas-red mb-2">Não perca mais tempo!</h3>
          <p className="mb-6 text-stone-500">O Natal está chegando. Garanta sua tranquilidade agora.</p>
          <button 
             onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
             className="w-full md:w-auto bg-christmas-red hover:bg-red-700 text-white font-bold py-4 px-12 rounded-full text-xl transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            GARANTIR MINHA CEIA PERFEITA
          </button>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;