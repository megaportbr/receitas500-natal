import React from 'react';
import { ChevronDown, Star } from 'lucide-react';

const HeroSection: React.FC = () => {
  const scrollToPricing = () => {
    const section = document.getElementById('pricing');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative w-full min-h-[90vh] flex items-center justify-center bg-christmas-darkRed text-white overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/christmasfeast/1920/1080" 
          alt="Ceia de Natal farta" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-christmas-darkRed/90 to-christmas-darkRed"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl pt-16 pb-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 shadow-lg">
          <Star className="text-yellow-400 fill-yellow-400 w-4 h-4" />
          <span className="uppercase tracking-widest text-xs md:text-sm font-bold text-yellow-300">O Guia Oficial do Natal 2025</span>
          <Star className="text-yellow-400 fill-yellow-400 w-4 h-4" />
        </div>

        {/* Powerful Headline */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.1] drop-shadow-2xl tracking-tight">
          Tenha a Ceia de Natal <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 italic relative">
             Mais Elogiada
             <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-500 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
               <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
             </svg>
          </span> da Sua Vida!
        </h1>

        {/* Persuasive Subheadline */}
        <h2 className="text-lg md:text-2xl font-light mb-12 text-stone-100 max-w-3xl mx-auto leading-relaxed">
          Descubra o segredo para preparar pratos suculentos, economizar horas na cozinha e encantar a todos, <strong className="font-bold text-white bg-red-600/50 px-1 rounded">mesmo sem experiência culinária.</strong>
        </h2>

        {/* CTA */}
        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={scrollToPricing}
            className="group relative bg-green-600 hover:bg-green-500 text-white font-bold py-6 px-12 rounded-full text-xl md:text-3xl shadow-[0_0_40px_rgba(34,197,94,0.6)] transition-all transform hover:scale-105 active:scale-95 border-b-4 border-green-800 hover:border-green-700"
          >
            <span className="drop-shadow-md">QUERO UMA CEIA PERFEITA</span>
            <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-pulse"></div>
          </button>
          
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-stone-300 font-medium bg-black/20 px-6 py-3 rounded-xl backdrop-blur-sm border border-white/5">
            <span className="flex items-center gap-2"><span className="text-green-400">✓</span> Acesso Imediato</span>
            <span className="hidden md:inline text-stone-500">|</span>
            <span className="flex items-center gap-2"><span className="text-green-400">✓</span> Compra Segura</span>
            <span className="hidden md:inline text-stone-500">|</span>
            <span className="flex items-center gap-2"><span className="text-green-400">✓</span> 7 Dias de Garantia</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/30 hover:text-white/80 transition-colors cursor-pointer" onClick={scrollToPricing}>
        <ChevronDown size={40} />
      </div>
    </header>
  );
};

export default HeroSection;