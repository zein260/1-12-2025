import React from 'react';

interface SkeletonLoaderProps {
  type?: 'text' | 'title' | 'button' | 'card' | 'chat';
  lines?: number;
  className?: string;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ 
  type = 'text', 
  lines = 1, 
  className = '' 
}) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'title':
        return <div className={`skeleton skeleton-title w-3/4 ${className}`} />;
      
      case 'button':
        return <div className={`skeleton skeleton-button ${className}`} />;
      
      case 'card':
        return (
          <div className={`bg-slate-800/30 rounded-xl p-4 sm:p-6 border border-slate-700/50 ${className}`}>
            <div className="skeleton skeleton-title w-1/2 mb-4" />
            <div className="skeleton skeleton-text w-full mb-2" />
            <div className="skeleton skeleton-text w-3/4 mb-4" />
            <div className="skeleton skeleton-button w-24" />
          </div>
        );
      
      case 'chat':
        return (
          <div className={`space-y-4 ${className}`}>
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  index % 2 === 0 ? 'bg-gray-800' : 'bg-white/10'
                }`}>
                  <div className="skeleton skeleton-text w-full mb-1" />
                  <div className="skeleton skeleton-text w-2/3" />
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'text':
      default:
        return (
          <div className={className}>
            {Array.from({ length: lines }).map((_, index) => (
              <div 
                key={index} 
                className={`skeleton skeleton-text ${
                  index === lines - 1 ? 'w-2/3' : 'w-full'
                }`} 
              />
            ))}
          </div>
        );
    }
  };

  return renderSkeleton();
};

export default SkeletonLoader;