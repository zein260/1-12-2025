import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CircuitLogo, CircuitIcon } from '../shared/CircuitLogo';
import GetStartedModal from '../shared/GetStartedModal';
import ViewDemoModal from '../shared/ViewDemoModal';

const HeroSection = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isViewDemoModalOpen, setIsViewDemoModalOpen] = useState(false);

  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsGetStartedModalOpen(true);
  };

  const handleViewDemoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsViewDemoModalOpen(true);
  };

  // Mock webpage images for the scrolling strip
  const websiteLogos = [
    {
      id: 1,
      name: 'Meridian Dynamics',
      style: 'logo-style-1'
    },
    {
      id: 2,
      name: 'Apex Ventures',
      style: 'logo-style-2'
    },
    {
      id: 3,
      name: 'Catalyst Group',
      style: 'logo-style-3'
    },
    {
      id: 4,
      name: 'Pinnacle Solutions',
      style: 'logo-style-4'
    },
    {
      id: 5,
      name: 'Vanguard Technologies',
      style: 'logo-style-5'
    },
    {
      id: 6,
      name: 'Nexus Enterprises',
      style: 'logo-style-6'
    },
    {
      id: 7,
      name: 'Sterling Innovations',
      style: 'logo-style-7'
    },
    {
      id: 8,
      name: 'Horizon Capital',
      style: 'logo-style-8'
    }
  ];
  return (
    <>
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Spline Animation Background - Full Coverage */}
        <div className="absolute inset-0 w-full h-full z-0">
          <spline-viewer 
            url="https://prod.spline.design/GL2mDcIdfR6j5XcQ/scene.splinecode"
            style={{ width: '100%', height: '100%' }}
          ></spline-viewer>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            {/* Large AllyFlow Logo */}
            <div className="flex justify-center mb-8">
              <CircuitLogo size="large" />
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-100 mb-6 leading-tight px-4">
              The #1 AI Automation Platform for Growing Businesses
            </h1>
            
            {/* THE ALLYFLOW IMPACT GUARANTEE */}
            <div className="mb-8 sm:mb-12">
              <span className="text-xs sm:text-sm font-medium text-slate-400 tracking-widest uppercase px-4">
                THE ALLYFLOW IMPACT GUARANTEE
              </span>
            </div>

            {/* CTA Buttons with Logos */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 px-4">
              <button 
                onClick={handleGetStartedClick}
                className="w-full sm:w-auto btn-hero-cta"
                aria-label="Get started with AllyFlow"
              >
                Get started
              </button>
              <button 
                onClick={handleViewDemoClick}
                className="w-full sm:w-auto btn-hero-cta"
                aria-label="View demo"
              >
                View demos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Auto-Scrolling Website Strip */}
      <section className="py-4 sm:py-8 md:py-12 lg:py-16 bg-black overflow-hidden">
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 lg:w-32 bg-gradient-to-r from-black to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 lg:w-32 bg-gradient-to-l from-black to-transparent z-10"></div>
          
          {/* Scrolling container */}
          <div className="scrolling-strip">
            <div className="scrolling-content">
              {/* First set of images */}
              {websiteLogos.map((website) => (
                <div key={website.id} className="fictional-logo-item">
                  <span className={`logo-text ${website.fontStyle}`}>{website.name}</span>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {websiteLogos.map((website) => (
                <div key={`duplicate-${website.id}`} className="fictional-logo-item">
                  <span className={`logo-text ${website.fontStyle}`}>{website.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <GetStartedModal 
        isOpen={isGetStartedModalOpen} 
        onClose={() => setIsGetStartedModalOpen(false)} 
      />
      <ViewDemoModal 
        isOpen={isViewDemoModalOpen} 
        onClose={() => setIsViewDemoModalOpen(false)} 
      />
    </>
  );
};

export default HeroSection;