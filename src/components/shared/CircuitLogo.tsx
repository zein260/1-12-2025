import React from 'react';

interface CircuitLogoProps {
  size: 'small' | 'medium' | 'large';
}

interface CircuitIconProps {
  className?: string;
}

export const CircuitLogo: React.FC<CircuitLogoProps> = ({ size }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'text-xl';
      case 'medium':
        return 'text-2xl';
      case 'large':
        return 'text-6xl md:text-7xl';
      default:
        return 'text-xl';
    }
  };

  const getCircuitSize = () => {
    switch (size) {
      case 'small':
        return 'w-6 h-6';
      case 'medium':
        return 'w-8 h-8';
      case 'large':
        return 'w-16 h-16';
      default:
        return 'w-6 h-6';
    }
  };

  return (
    <div className={`flex items-center space-x-2 ${getSizeClasses()}`}>
      {/* "Ally" Text */}
      <span 
        className="font-bold tracking-wide text-slate-100"
        style={{ 
          fontFamily: 'Inter, sans-serif',
          fontWeight: '700',
          letterSpacing: '0.02em'
        }}
      >
        Ally
      </span>
      
      {/* "Flow" Text with Custom Circuit "o" */}
      <span 
        className="font-medium tracking-wide text-slate-100"
        style={{ 
          fontFamily: 'Inter, sans-serif',
          fontWeight: '500',
          letterSpacing: '0.03em'
        }}
      >
        Fl
        {/* Custom "o" with Circuit Icon */}
        <span className="relative inline-block mx-1">
          <span className="opacity-0">o</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`relative ${getCircuitSize()}`}>
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-slate-100 opacity-60"></div>
              {/* Inner flowing dots */}
              <div className="absolute top-0 left-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-x-1/2 animate-pulse"></div>
              <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-x-1/2 animate-pulse delay-300"></div>
              <div className="absolute left-0 top-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-y-1/2 animate-pulse delay-150"></div>
              <div className="absolute right-0 top-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-y-1/2 animate-pulse delay-450"></div>
              {/* Center pulse */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-slate-100 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>
        </span>
        w
      </span>
    </div>
  );
};

export const CircuitIcon: React.FC<CircuitIconProps> = ({ className = "w-5 h-5" }) => {
  return (
    <div className={`relative ${className}`}>
      <svg className={className} viewBox="0 0 20 20" fill="none">
        <line x1="2" y1="5" x2="18" y2="5" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
        <line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
        <line x1="2" y1="15" x2="18" y2="15" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
        <line x1="5" y1="2" x2="5" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
        <line x1="10" y1="2" x2="10" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
        <line x1="15" y1="2" x2="15" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
        <circle cx="5" cy="5" r="1" fill="#3B82F6"/>
        <circle cx="15" cy="5" r="1" fill="#3B82F6"/>
        <circle cx="5" cy="15" r="1" fill="#3B82F6"/>
        <circle cx="15" cy="15" r="1" fill="#3B82F6"/>
        <circle cx="10" cy="10" r="1.5" fill="currentColor"/>
      </svg>
    </div>
  );
};