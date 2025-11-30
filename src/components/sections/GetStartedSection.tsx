import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import GetStartedModal from '../shared/GetStartedModal';

const GetStartedSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  return (
    <>
      <section className="section bg-primary-bg">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-100 mb-6 sm:mb-8 px-4">
              Get Started with AllyFlow Today
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-400 max-w-4xl mx-auto leading-relaxed mb-8 sm:mb-12 px-4">
              Transform your business operations with intelligent AI automation. Join thousands of businesses already using AllyFlow to streamline their processes and boost productivity.
            </p>
            
            <button 
              onClick={handleGetStartedClick}
              className="btn-hero-cta mx-auto w-full sm:w-auto"
              aria-label="Get started with AllyFlow today"
            >
              <span>Get Started</span>
            </button>
          </div>
        </div>
      </section>

      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default GetStartedSection;