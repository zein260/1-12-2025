import React, { useState } from 'react';
import { ShoppingCart, TrendingUp, Banknote, Heart, Shield, Plane, Package, Activity, Dumbbell } from 'lucide-react';
import GetStartedModal from '../shared/GetStartedModal';

const IndustrySection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const industries = [
    {
      icon: <ShoppingCart className="h-12 w-12 text-white" />,
      title: 'E-commerce',
      description: 'Boost online sales with intelligent product recommendations, automated customer support, and streamlined order processing.',
      benefits: [
        'Automated product recommendations increase sales by 35%',
        'Instant customer support reduces cart abandonment',
        'Smart inventory management prevents stockouts',
        'Personalized shopping experiences drive loyalty'
      ]
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-white" />,
      title: 'Marketing & Sales',
      description: 'Transform your marketing funnel with AI-powered lead qualification, automated follow-ups, and intelligent campaign optimization.',
      benefits: [
        'Qualify leads 3x faster with AI services',
        'Automated email sequences increase conversions',
        'Smart campaign optimization improves ROI',
        'Predictive analytics identify best prospects'
      ]
    },
    {
      icon: <Banknote className="h-12 w-12 text-white" />,
      title: 'Banking & Finance',
      description: 'Enhance customer service with secure AI assistants that handle inquiries, process applications, and provide financial guidance.',
      benefits: [
        'Instant account inquiries and balance checks',
        'Automated loan pre-qualification process',
        'Fraud detection and security alerts',
        'Personalized financial advice and planning'
      ]
    },
    {
      icon: <Heart className="h-12 w-12 text-white" />,
      title: 'Healthcare',
      description: 'Improve patient care with AI that handles appointment scheduling, symptom checking, and administrative tasks while maintaining HIPAA compliance.',
      benefits: [
        'Automated appointment scheduling reduces no-shows',
        'AI symptom checker provides initial guidance',
        'Insurance verification and claims processing',
        'Patient follow-up and medication reminders'
      ]
    },
    {
      icon: <Activity className="h-12 w-12 text-white" />,
      title: 'Medical Clinics',
      description: 'Streamline clinic operations with AI-powered patient intake, appointment management, and automated follow-up care coordination.',
      benefits: [
        'Automated patient intake and registration',
        'Smart appointment scheduling and reminders',
        'Treatment plan follow-up automation',
        'Insurance verification and billing support'
      ]
    },
    {
      icon: <Dumbbell className="h-12 w-12 text-white" />,
      title: 'Fitness & Gyms',
      description: 'Enhance member experience with AI-powered class booking, personalized workout recommendations, and automated membership management.',
      benefits: [
        'Automated class booking and waitlist management',
        'Personalized workout and nutrition recommendations',
        'Member engagement and retention campaigns',
        'Equipment maintenance scheduling and alerts'
      ]
    },
    {
      icon: <Shield className="h-12 w-12 text-white" />,
      title: 'Insurance',
      description: 'Streamline claims processing, policy inquiries, and risk assessment with intelligent automation that improves accuracy and speed.',
      benefits: [
        'Automated claims processing reduces wait times',
        'AI risk assessment improves underwriting',
        'Instant policy quotes and comparisons',
        'Fraud detection and prevention systems'
      ]
    },
    {
      icon: <Plane className="h-12 w-12 text-white" />,
      title: 'Travel & Hospitality',
      description: 'Enhance guest experiences with AI concierges, automated booking systems, and personalized travel recommendations.',
      benefits: [
        'AI concierge handles guest requests 24/7',
        'Automated booking and reservation management',
        'Personalized travel recommendations',
        'Dynamic pricing optimization'
      ]
    },
    {
      icon: <Package className="h-12 w-12 text-white" />,
      title: 'Supply Chain',
      description: 'Optimize logistics with AI-powered demand forecasting, inventory management, and automated supplier communications.',
      benefits: [
        'Predictive demand forecasting reduces waste',
        'Automated supplier order management',
        'Real-time inventory tracking and alerts',
        'Route optimization for delivery efficiency'
      ]
    }
  ];

  // Show first 3 industries initially, then all 9 when "Show More" is clicked
  const displayedIndustries = showAll ? industries : industries.slice(0, 3);

  return (
    <>
      <section className="section bg-primary-bg">
        <div className="container-custom">
          <div className="section-title">
            <h2 className="text-slate-100 text-5xl md:text-6xl font-bold">How Our AI Services Help Businesses</h2>
            <p className="text-xl md:text-2xl text-slate-400 mt-6 max-w-4xl mx-auto leading-relaxed">
              Our intelligent AI solutions are transforming operations across industries, 
              delivering measurable results and competitive advantages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-12 sm:mt-16">
            {displayedIndustries.map((industry, index) => (
              <div key={index} className="group">
                <div className="card h-full group-hover:scale-105 p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4 sm:mb-6 text-center sm:text-left">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-3 sm:mb-0 sm:mr-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      {industry.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-100">
                      {industry.title}
                    </h3>
                  </div>
                  
                  <p className="text-slate-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base lg:text-lg text-center sm:text-left">
                    {industry.description}
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-100 text-base sm:text-lg text-center sm:text-left">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {industry.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start text-center sm:text-left">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 mr-3 flex-shrink-0" />
                          <span className="text-slate-400 text-sm sm:text-base">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Show More Button */}
          {!showAll && (
            <div className="text-center mt-8 sm:mt-12 px-4">
              <button
                onClick={() => setShowAll(true)}
                className="btn-hero-cta w-full sm:w-auto"
              >
                Show More Industries
              </button>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-16">
            <div className="card p-6 sm:p-8 lg:p-12 text-slate-100">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 px-4">Ready to Transform Your Industry?</h3>
              <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 text-slate-400 px-4">
                Join thousands of businesses already using our AI solutions to drive growth and efficiency.
              </p>
              <button 
                onClick={handleGetStartedClick}
                className="btn-hero-cta w-full sm:w-auto"
              >
                Get Started Today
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

export default IndustrySection;