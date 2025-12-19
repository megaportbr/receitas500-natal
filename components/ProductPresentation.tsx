import React from 'react';
import { BookOpen, Utensils, Gift, Coffee } from 'lucide-react';

const ProductPresentation: React.FC = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
       {/* Decorative Elements */}
       <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
       <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          <div className="w-full">
            <div className="inline-block bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm font-bold mb-4">
              O GUIA DEFINITIVO
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-christmas-darkRed mb-6">
              500 Receitas Especiais de Natal
            </h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Chega de procurar receitas na internet que nunca funcionam. Reunimos as melhores, mais saborosas e práticas receitas para você montar desde uma ceia simples até um banquete luxuoso.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10 text-left">
              <FeatureItem icon={<Utensils className="w-5 h-5" />} text="Pratos Principais Suculentos" />
              <FeatureItem icon={<Coffee className="w-5 h-5" />} text="Sobremesas de Vitrine" />
              <FeatureItem icon={<Gift className="w-5 h-5" />} text="Acompanhamentos Perfeitos" />
              <FeatureItem icon={<BookOpen className="w-5 h-5" />} text="Receitas Passo a Passo" />
            </div>

            <div className="p-6 bg-stone-50 rounded-lg border-l-4 border-christmas-gold inline-block text-left">
              <p className="font-semibold text-stone-700">
                ✨ Bônus: Dicas de organização e decoração para a mesa posta!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureItem: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <div className="flex items-center gap-3 text-stone-700 font-medium p-2 hover:bg-stone-50 rounded-lg transition-colors">
    <div className="text-christmas-green bg-green-50 p-2 rounded-lg">
      {icon}
    </div>
    {text}
  </div>
);

export default ProductPresentation;