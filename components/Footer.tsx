import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-2 font-serif text-stone-200">Receitas Especiais de Natal © 2025</p>
        <p className="text-sm">Todos os direitos reservados.</p>
        <div className="flex justify-center gap-4 mt-4 text-xs">
          <span className="hover:text-white cursor-pointer">Termos de Uso</span>
          <span className="hover:text-white cursor-pointer">Privacidade</span>
          <span className="hover:text-white cursor-pointer">Contato</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;