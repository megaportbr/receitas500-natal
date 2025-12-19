import React from 'react';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import ProductPresentation from './components/ProductPresentation';
import BenefitsSection from './components/BenefitsSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import GuaranteeSection from './components/GuaranteeSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans antialiased overflow-x-hidden">
      <HeroSection />
      <ProblemSection />
      <ProductPresentation />
      <BenefitsSection />
      <PricingSection />
      <TestimonialsSection />
      <GuaranteeSection />
      <Footer />
    </div>
  );
};

export default App;