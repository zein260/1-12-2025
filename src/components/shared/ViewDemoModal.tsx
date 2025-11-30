import React, { useState } from 'react';
import { X, Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CircuitLogo, CircuitIcon } from './CircuitLogo';

interface ViewDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ViewDemoModal: React.FC<ViewDemoModalProps> = ({ isOpen, onClose }) => {
  const demos = [
    {
      name: 'AI Lead Capture Bot',
      description: 'See how our AI captures and qualifies leads automatically.',
      link: '/demos/lead-capture'
    },
    {
      name: 'AI Customer Support',
      description: 'Watch AI resolve customer inquiries instantly.',
      link: '/demos/customer-support'
    },
    {
      name: 'AI Appointment Setter',
      description: 'Experience seamless appointment scheduling automation.',
      link: '/demos/appointment-setter'
    },
    {
      name: 'Social Media AI DM Bot',
      description: 'Explore automated social media engagement.',
      link: '/demos/social-media-bot'
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-black border border-white/20 rounded-xl max-w-2xl w-full relative mx-2 sm:mx-0 max-h-[95vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/70 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center z-10"
        >
          <X size={24} />
        </button>

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex justify-center mb-4">
              <CircuitLogo size="medium" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">AllyFlow Demos</h2>
            <p className="text-sm sm:text-base text-white/70">
              Choose a demo to see our AI solutions in action.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {demos.map((demo, index) => (
              <Link
                key={index}
                to={demo.link}
                onClick={onClose}
                className="btn-hero-cta bg-white/10 border-white/20 hover:bg-white/20 group"
                aria-label={`View ${demo.name} demo`}
              >
                <div className="flex flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform mx-auto sm:mx-0">
                      <Play className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {demo.name}
                    </h3>
                    <p className="text-white/70 text-xs sm:text-sm mb-3">
                      {demo.description}
                    </p>
                    <div className="flex items-center justify-center sm:justify-start text-blue-400 text-xs sm:text-sm font-medium">
                      <span>Watch Demo</span>
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewDemoModal;