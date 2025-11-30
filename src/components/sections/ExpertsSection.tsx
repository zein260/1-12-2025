import React from 'react';
import { Target, Zap, Shield, Users } from 'lucide-react';

const ExpertsSection = () => {
  return (
    <section className="section bg-black">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-white mb-8">
            Built for Businesses by Leading AI Experts
          </h2>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed">
            AllyFlow is crafted by a team of seasoned AI engineers and automation specialists who design powerful tools specifically to help businesses capture more leads, book more appointments, and deliver better customer support—with less manual work. Every feature is built with real business needs in mind, so you can grow faster with confidence.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExpertsSection;