import React from 'react';
import { CircuitLogo } from '../shared/CircuitLogo';

const AllyFlowDescriptionSection = () => {
  return (
    <section className="section bg-primary-bg">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Opening Quote */}
          <div className="text-center mb-20">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold text-white text-center leading-relaxed px-4">
              "The companies thriving in <span className="text-indigo-400 font-bold">2025</span> are the ones that integrate <span className="text-indigo-400 font-bold">AI</span>—<br/>
              just as those who embraced <span className="text-indigo-400 font-bold">technology</span> led the market in <span className="text-indigo-400 font-bold">2005</span>."
            </p>
            <p className="text-sm sm:text-base text-slate-400 text-center mt-6 px-4">
              With AllyFlow, intelligent automation becomes your competitive advantage.
            </p>
          </div>
          
          {/* AllyFlow outperforms every automation platform */}
          <div className="text-center mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-100 mb-8 leading-tight px-4">
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3">
                <div className="transform scale-75 sm:scale-100">
                  <CircuitLogo size="large" />
                </div>
                <span className="text-center">outperforms every automation platform. Every time.</span>
              </div>
            </h2>
          </div>

          {/* Developed by leading experts */}
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-100 mb-6 sm:mb-8 px-4">
              Developed by leading experts in AI and automation
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-slate-400 leading-relaxed max-w-5xl mx-auto px-4">
              The AllyFlow Team, a dedicated group of AI specialists, engineers, and designers, continuously advance our platform through cutting-edge research, rigorous testing, and innovation—sharing valuable insights regularly in our AI research blog.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AllyFlowDescriptionSection;