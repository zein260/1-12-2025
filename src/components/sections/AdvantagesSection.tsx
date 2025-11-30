import React, { useState } from 'react';
import { Clock, DollarSign, Users, TrendingUp, Shield, Zap, Globe, BarChart3 } from 'lucide-react';
import GetStartedModal from '../shared/GetStartedModal';

const AdvantagesSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const advantages = [
    {
      icon: <Clock className="h-8 w-8 text-sky-400" />,
      title: '24/7 Availability',
      description: 'Never miss a customer inquiry or lead. Our AI services work around the clock, ensuring your business is always responsive.',
      stats: '3x faster response times'
    },
    {
      icon: <DollarSign className="h-8 w-8 text-green-500" />,
      title: 'Cost Reduction',
      description: 'Reduce customer service costs by up to 60% while handling more inquiries than ever before.',
      stats: 'Up to 60% cost savings'
    },
    {
      icon: <Users className="h-8 w-8 text-indigo-500" />,
      title: 'Improved Customer Experience',
      description: 'Provide instant, accurate responses that delight customers and build lasting relationships.',
      stats: '95% customer satisfaction'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-orange-500" />,
      title: 'Increased Conversions',
      description: 'Guide prospects through your sales funnel with intelligent conversations that convert.',
      stats: '40% higher conversion rates'
    },
    {
      icon: <Shield className="h-8 w-8 text-red-500" />,
      title: 'Consistent Quality',
      description: 'Eliminate human error and ensure every customer interaction meets your high standards.',
      stats: '99% accuracy rate'
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-500" />,
      title: 'Instant Scalability',
      description: 'Handle thousands of conversations simultaneously without hiring additional staff.',
      stats: 'Unlimited concurrent chats'
    },
    {
      icon: <Globe className="h-8 w-8 text-teal-500" />,
      title: 'Multi-language Support',
      description: 'Serve global customers in their preferred language with AI-powered translation.',
      stats: '50+ languages supported'
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-indigo-400" />,
      title: 'Data-Driven Insights',
      description: 'Gain valuable insights from every conversation to improve your products and services.',
      stats: 'Real-time analytics'
    }
  ];

  return (
    <>
      <section className="section bg-black">
        <div className="container-custom">
          <div className="section-title">
            <h2 className="text-white">Advantages of AI Services</h2>
            <p className="section-subtitle">
              Discover why thousands of businesses are choosing AI services to revolutionize 
              their customer interactions and operational efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {advantages.map((advantage, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-purple-500/20 hover:shadow-2xl border border-gray-700 hover:border-purple-400/50 p-6 h-full text-center group-hover:scale-105">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-gray-600">
                      {advantage.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3">
                    {advantage.title}
                  </h3>
                  
                  <p className="text-white/80 text-sm mb-4 leading-relaxed">
                    {advantage.description}
                  </p>
                  
                  <div className="mt-auto">
                    <div className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                      {advantage.stats}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Section */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-center text-navy-900 dark:text-white mb-12">
              Traditional vs AI-Powered Solutions
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Traditional */}
              <div className="bg-black/20 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border-2 border-red-500/30 p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-red-500/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold text-white">Traditional Approach</h4>
                </div>
                
                <ul className="space-y-3">
                  {[
                    'Limited to business hours',
                    'High operational costs',
                    'Inconsistent service quality',
                    'Long response times',
                    'Limited scalability',
                    'Human error prone',
                    'Expensive to scale'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-white/70">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI-Powered */}
              <div className="bg-black/20 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border-2 border-green-500/30 p-8 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Recommended
                  </div>
                </div>
                
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-500/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold text-white">AI-Powered Solution</h4>
                </div>
                
                <ul className="space-y-3">
                  {[
                    '24/7 availability',
                    '60% cost reduction',
                    'Consistent high quality',
                    'Instant responses',
                    'Unlimited scalability',
                    '99% accuracy rate',
                    'Easy to expand'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-white/70">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-16 text-center">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-white/80 mb-8">
                Join thousands of businesses already using AI to revolutionize their customer service and boost their bottom line.
              </p>
              <button 
                onClick={handleGetStartedClick}
                className="btn-hero-cta"
              >
                Start Your Free Trial Today
              </button>
            </div>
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

export default AdvantagesSection;