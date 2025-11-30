import React, { useState } from 'react';
import { Check, ArrowRight, Zap, Users, MessageSquare, Calendar, Bot, Globe } from 'lucide-react';
import GetStartedModal from '../shared/GetStartedModal';
import ContactModal from '../shared/ContactModal';

const PricingSection = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsGetStartedModalOpen(true);
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsContactModalOpen(true);
  };

  const automationOptions = [
    {
      id: 'leads',
      icon: <Zap className="h-8 w-8 text-blue-400" />,
      title: 'Capture Leads',
      description: 'Smart AI bots that engage visitors, qualify prospects, and sync directly to your CRM for instant follow-up.',
      features: ['Website chat integration', 'Lead scoring & qualification', 'CRM sync (HubSpot, Salesforce, etc.)', '24/7 lead capture']
    },
    {
      id: 'support',
      icon: <MessageSquare className="h-8 w-8 text-green-400" />,
      title: 'Handle Customer Support',
      description: 'AI assistants that resolve 85% of inquiries instantly, create tickets for complex issues, and escalate when needed.',
      features: ['Instant FAQ responses', 'Ticket creation & routing', 'Knowledge base integration', 'Multi-language support']
    },
    {
      id: 'appointments',
      icon: <Calendar className="h-8 w-8 text-purple-400" />,
      title: 'Book Appointments',
      description: 'Automated scheduling that checks availability, prevents double-bookings, and sends reminders automatically.',
      features: ['Real-time calendar sync', 'Automated reminders', 'Time zone handling', 'Rescheduling management']
    },
    {
      id: 'custom',
      icon: <Bot className="h-8 w-8 text-orange-400" />,
      title: 'Custom AI + Website',
      description: 'Complete AI-powered website with tailored automation workflows designed specifically for your business needs.',
      features: ['Custom website design', 'Tailored AI workflows', 'Advanced integrations', 'Priority support']
    }
  ];

  const toggleCard = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <>
      <section className="section bg-primary-bg relative overflow-hidden">
        <div className="container-custom relative z-10">
          {/* Opening Quote */}
          <div className="text-center mb-12">
            <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-slate-200 italic mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed px-4">
              "We work differently — because every business is different."
            </blockquote>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed px-4">
              At AllyFlow, we believe pricing should reflect your unique goals, not force you into a tier. Whether you're looking for a quick start or a complete AI-powered system, we'll work with you to build the right plan.
            </p>
          </div>

          {/* Main Headline */}
          <div className="section-title">
            <h2 className="text-slate-100 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold px-4">Let's Build the Right Plan Together</h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-400 mt-4 sm:mt-6 max-w-4xl mx-auto leading-relaxed px-4">
              We don't believe in one-size-fits-all. Every business is different — and so is every AllyFlow solution.
            </p>
          </div>

          {/* Choose Your Path Section */}
          <div className="mt-16 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-slate-100 mb-4 px-4">Choose Your Path</h3>
              <p className="text-sm sm:text-base md:text-lg text-slate-400 px-4">Choose the AllyFlow path that fits your business.</p>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {/* Quick Start */}
                <div className="card-outline-white p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-transparent rounded-2xl flex items-center justify-center mx-auto sm:mx-0">
                        <Zap className="h-8 w-8 text-blue-400" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-100 mb-3 text-center sm:text-left">Quick Start</h4>
                      <p className="text-slate-300 mb-4 text-sm sm:text-base lg:text-lg text-center sm:text-left">Pre-built AI tools (Lead Bot, Support Assistant, etc.)</p>
                      <ul className="space-y-2 mb-6">
                        <li className="flex items-center text-slate-400 text-sm sm:text-base justify-center sm:justify-start">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Ideal for startups and small teams
                        </li>
                        <li className="flex items-center text-slate-400 text-sm sm:text-base justify-center sm:justify-start">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Simple onboarding
                        </li>
                        <li className="flex items-center text-slate-400 text-sm sm:text-base justify-center sm:justify-start">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Ready-to-use AI tools
                        </li>
                      </ul>
                      <div className="text-center sm:text-left">
                      <button
                        onClick={handleGetStartedClick}
                        className="btn-hero-cta w-full sm:w-auto"
                        aria-label="Launch fast with AllyFlow"
                      >
                        <span>Launch Fast</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Custom Solution */}
                <div className="card-outline-white p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-transparent rounded-2xl flex items-center justify-center mx-auto sm:mx-0">
                        <Globe className="h-8 w-8 text-purple-400" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-100 mb-3 text-center sm:text-left">Custom Solution</h4>
                      <p className="text-slate-300 mb-4 text-sm sm:text-base lg:text-lg text-center sm:text-left">Tailored AI workflows + website</p>
                      <ul className="space-y-2 mb-6">
                        <li className="flex items-center text-slate-400 text-sm sm:text-base justify-center sm:justify-start">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Includes integrations and advanced logic
                        </li>
                        <li className="flex items-center text-slate-400 text-sm sm:text-base justify-center sm:justify-start">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Priority support & onboarding
                        </li>
                        <li className="flex items-center text-slate-400 text-sm sm:text-base justify-center sm:justify-start">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Fully customized for your business
                        </li>
                      </ul>
                      <div className="text-center sm:text-left">
                      <button
                        onClick={handleContactClick}
                        className="btn-hero-cta w-full sm:w-auto"
                        aria-label="Request your custom plan"
                      >
                        <span>Request Your Plan</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>

            {/* Get Started CTA */}
            <div className="text-center mt-8 sm:mt-12 px-4">
              <button
                onClick={handleGetStartedClick}
                className="btn-hero-cta mx-auto w-full sm:w-auto"
                aria-label="Get started with AllyFlow"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* What Do You Need Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-slate-100 mb-4 px-4">What Do You Need?</h3>
              <p className="text-sm sm:text-base md:text-lg text-slate-400 px-4">What are you looking to automate today?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
              {automationOptions.map((option) => (
                <div key={option.id} className="card p-4 sm:p-6 cursor-pointer transition-all duration-300 hover:scale-105">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 mb-4 text-center sm:text-left">
                    <div className="flex-shrink-0">
                      {option.icon}
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-slate-100">{option.title}</h4>
                  </div>
                  
                  <p className="text-sm sm:text-base text-slate-300 mb-4 text-center sm:text-left">{option.description}</p>
                  
                  {expandedCard === option.id && (
                    <div className="mb-4 animate-fadeIn text-center sm:text-left">
                      <ul className="space-y-2">
                        {option.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-slate-400 text-sm sm:text-base justify-center sm:justify-start">
                            <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="flex space-x-3 justify-center sm:justify-start">
                    <button
                      onClick={handleContactClick}
                      className="text-blue-400 hover:text-blue-300 font-medium transition-colors text-xs sm:text-sm flex items-center space-x-1 min-h-[44px]"
                    >
                      <span>Let's Build It Together</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA Section */}
          <div className="mt-20 text-center">
            <div className="card p-6 sm:p-8 lg:p-12 text-slate-100">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 px-4">Ready to Get Started?</h3>
              <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 text-slate-400 px-4">
                Let's discuss your specific needs and build the perfect AI solution for your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={handleGetStartedClick}
                  className="btn-hero-cta w-full sm:w-auto"
                  aria-label="Start your AllyFlow journey"
                >
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                  <span>Start Your Journey</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GetStartedModal 
        isOpen={isGetStartedModalOpen} 
        onClose={() => setIsGetStartedModalOpen(false)} 
      />
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </>
  );
};

export default PricingSection;