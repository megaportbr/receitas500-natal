import React from 'react';
import { AlertCircle, Clock, Frown } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h3 className="text-christmas-darkRed font-bold tracking-wider uppercase mb-3">Identifique-se</h3>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-stone-800">
            Todo ano é a <span className="underline decoration-christmas-red decoration-4 underline-offset-4">mesma correria?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-christmas-red hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Frown className="text-christmas-red w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-center">Falta de Criatividade</h4>
            <p className="text-stone-600 text-center">
              Cansada de fazer sempre o mesmo pernil ressecado e o arroz com passas que ninguém aguenta mais?
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-christmas-red hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <AlertCircle className="text-christmas-red w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-center">Medo de Errar</h4>
            <p className="text-stone-600 text-center">
              O medo da receita dar errado na frente de todos os convidados te deixa ansiosa e estressada?
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-christmas-red hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Clock className="text-christmas-red w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-center">Horas na Cozinha</h4>
            <p className="text-stone-600 text-center">
              Você passa o dia inteiro cozinhando e chega na hora da ceia exausta, sem energia para aproveitar?
            </p>
          </div>
        </div>

        <div className="mt-16 bg-christmas-cream border border-yellow-200 rounded-xl p-8 text-center max-w-3xl mx-auto shadow-sm">
          <p className="text-xl md:text-2xl font-serif text-stone-800 italic">
            "Não precisa ser assim. Este ano, o Natal será leve, organizado e absolutamente delicioso."
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;