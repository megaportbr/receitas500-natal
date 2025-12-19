import React from 'react';
import { Check } from 'lucide-react';

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-stone-100">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-black text-stone-800 mb-4">
            Escolha Sua Ceia Perfeita
          </h2>
          <p className="text-xl text-stone-600">Garanta o sucesso do seu Natal por menos do que um Panetone.</p>
        </div>

        <div className="flex justify-center">
          
          {/* Main Offer Card - Now Centered and Alone */}
          <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-200 flex flex-col relative group transform hover:scale-105 transition-transform duration-300">
            <div className="p-8 flex-grow">
              <h3 className="text-3xl font-serif font-bold text-stone-700 mb-2 text-center">Edição Clássica</h3>
              <p className="text-stone-500 text-sm mb-6 text-center">O essencial para um Natal incrível</p>
              
              <div className="flex items-baseline justify-center gap-3 mb-8">
                <span className="text-stone-400 line-through text-xl">R$ 67,90</span>
                <span className="text-5xl font-black text-christmas-red">R$ 19,90</span>
              </div>

              <div className="space-y-4 mb-8">
                <ul className="space-y-4">
                  <ListItem text="500 Receitas Especiais de Natal" highlight />
                  <ListItem text="Acesso Vitalício" />
                  <ListItem text="Receitas de Pratos Principais" />
                  <ListItem text="Sobremesas e Drinks" />
                  <ListItem text="Formato PDF (Alta Qualidade)" />
                </ul>
              </div>
            </div>
            
            <div className="p-8 pt-0 mt-auto">
              <a 
                href="https://pay.sunize.com.br/CWbVVdnP"
                className="block w-full text-center bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-green-200/50"
              >
                QUERO ESTE PACOTE
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const ListItem: React.FC<{ text: string; highlight?: boolean }> = ({ text, highlight }) => (
  <li className={`flex items-start gap-3 ${highlight ? 'font-bold text-stone-800' : 'text-stone-600'}`}>
    <div className={`mt-1 p-0.5 rounded-full ${highlight ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-500'}`}>
        <Check className="w-4 h-4" />
    </div>
    {text}
  </li>
);

export default PricingSection;