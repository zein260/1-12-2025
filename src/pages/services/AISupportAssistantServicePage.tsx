import React, { useState } from 'react';
import { MessageSquare, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import GetStartedModal from '../../components/shared/GetStartedModal';
import ViewDemoModal from '../../components/shared/ViewDemoModal';

const AISupportAssistantServicePage = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isViewDemoModalOpen, setIsViewDemoModalOpen] = useState(false);

  const otherServices = [
    { name: 'Lead Capture Bot', href: '/services/lead-capture-bot', description: 'Convert site visitors into leads using smart chat' },
    { name: 'Appointment Scheduler', href: '/services/appointment-scheduler', description: 'Let clients book via AI chat, synced with your calendar' },
    { name: 'AI Social Media DM Bot', href: '/services/social-media-dm-bot', description: 'Handle Instagram, FB, and WhatsApp DMs with AI' },
    { name: 'Website Creation', href: '/services/website-creation', description: 'Get a fast, professional site with built-in AI tools' },
  ];

  return (
    <>
      <main className="pt-20 bg-black text-white">
        {/* Hero Section */}
        <section className="py-16 bg-primary-bg">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                  <MessageSquare className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                AI Support Assistant
              </h1>
              <p className="text-xl text-slate-400 mb-8">
                Answer FAQs and reduce support workload with intelligent automation
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsViewDemoModalOpen(true)}
                  className="btn-hero-cta"
                >
                  Try It Now
                </button>
                <button
                  onClick={() => setIsGetStartedModalOpen(true)}
                  className="btn-hero-cta"
                >
                  Book a Demo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Full Explanation */}
        <section className="py-16">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-6">What It Does</h2>
              <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
                <p>
                  Our AI Support Assistant handles customer inquiries instantly, resolving 85% of common questions without human intervention. It understands context, provides accurate answers from your knowledge base, and seamlessly escalates complex issues to your human support team with full conversation history.
                </p>
                <p>
                  The system learns from every interaction, continuously improving its responses while maintaining your brand voice and tone. This means your customers get immediate help 24/7, while your support team focuses on high-value, complex issues that truly require human expertise.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Use Cases</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">E-commerce</h4>
                    <p className="text-slate-400">Handle order tracking, return policies, product questions, and shipping inquiries instantly.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">SaaS Platforms</h4>
                    <p className="text-slate-400">Provide technical support, account management, and feature explanations to users.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Healthcare</h4>
                    <p className="text-slate-400">Answer appointment questions, provide general health information, and handle billing inquiries.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Financial Services</h4>
                    <p className="text-slate-400">Assist with account inquiries, transaction questions, and basic financial guidance.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
                <div className="space-y-4">
                  {[
                    'Reduce support costs by up to 60%',
                    'Provide instant 24/7 customer support',
                    'Resolve 85% of inquiries automatically',
                    'Improve customer satisfaction scores',
                    'Free up human agents for complex issues',
                    'Scale support without hiring more staff'
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-slate-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-slate-900/30">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-8">Features</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Intelligent Ticket Creation</h3>
                    <p className="text-slate-400">Automatically creates and categorizes support tickets for complex issues.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Knowledge Base Integration</h3>
                    <p className="text-slate-400">Pulls accurate information from your existing documentation and FAQs.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Seamless Escalation</h3>
                    <p className="text-slate-400">Transfers complex issues to human agents with full conversation context.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Multi-language Support</h3>
                    <p className="text-slate-400">Communicates with customers in their preferred language automatically.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Integration Options</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Zendesk', 'Intercom', 'Freshdesk', 'Help Scout', 'Slack', 'Microsoft Teams', 'Shopify', 'WordPress'].map((integration) => (
                    <div key={integration} className="bg-slate-800/50 rounded-lg p-3 text-center">
                      <span className="text-slate-300 text-sm">{integration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-white mb-6">Ready to Transform Your Support?</h2>
              <p className="text-xl text-slate-400 mb-8">
                Start providing instant, intelligent customer support today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsViewDemoModalOpen(true)}
                  className="btn-hero-cta"
                >
                  Try It Now
                </button>
                <button
                  onClick={() => setIsGetStartedModalOpen(true)}
                  className="btn-hero-cta"
                >
                  Book a Demo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Other Services Section */}
        <section className="py-16 bg-slate-900/30">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-2">Explore Our Other Services</h2>
              <p className="text-slate-400 mb-8">(You can still integrate any of these with your chosen plan)</p>
              
              <div className="space-y-4">
                {otherServices.map((service) => (
                  <Link
                    key={service.name}
                    to={service.href}
                    className="block p-4 rounded-lg hover:bg-slate-800/30 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-slate-200">
                          {service.name}
                        </h3>
                        <p className="text-slate-400 mt-1">{service.description}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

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

export default AISupportAssistantServicePage;