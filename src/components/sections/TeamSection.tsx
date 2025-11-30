import React from 'react';
import { Users, Brain, Code, Lightbulb } from 'lucide-react';

const TeamSection = () => {
  return (
    <section className="section bg-black">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-white mb-8">
            Built by a world-class team of AI specialists
          </h2>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed">
            AllyFlow's dedicated team of over 40 machine learning engineers, data scientists, and product designers relentlessly innovate and refine our AI solutions through advanced research and experimentation—sharing their latest insights and breakthroughs in the AllyFlow AI blog.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;