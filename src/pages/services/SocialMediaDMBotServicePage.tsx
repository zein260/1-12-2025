import React, { useState } from 'react';
import { Share2, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import GetStartedModal from '../../components/shared/GetStartedModal';
import ViewDemoModal from '../../components/shared/ViewDemoModal';

const SocialMediaDMBotServicePage = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isViewDemoModalOpen, setIsViewDemoModalOpen] = useState(false);

  const otherServices = [
    { name: 'Lead Capture Bot', href: '/services/lead-capture-bot', description: 'Convert site visitors into leads using smart chat' },
    { name: 'AI Support Assistant', href: '/services/ai-support-assistant', description: 'Answer FAQs and reduce support workload' },
    { name: 'Appointment Scheduler', href: '/services/appointment-scheduler', description: 'Let clients book via AI chat, synced with your calendar' },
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
                  <Share2 className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                AI Social Media DM Bot
              </h1>
              <p className="text-xl text-slate-400 mb-8">
                Handle Instagram, Facebook, and WhatsApp DMs with intelligent AI automation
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
                  Our AI Social Media DM Bot monitors and responds to direct messages across Instagram, Facebook, and WhatsApp, turning social interactions into sales opportunities. It handles product inquiries, processes orders, books appointments, and provides customer support directly through your social media channels.
                </p>
                <p>
                  The system maintains your brand voice while providing instant, helpful responses that guide followers through your sales funnel. It can handle multiple conversations simultaneously, qualify leads, and seamlessly hand off complex inquiries to your human team when needed.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Use Cases</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">E-commerce Brands</h4>
                    <p className="text-slate-400">Answer product questions, process orders, and handle customer service through social DMs.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Restaurants & Food</h4>
                    <p className="text-slate-400">Take reservations, answer menu questions, and handle delivery inquiries via social media.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Fitness & Wellness</h4>
                    <p className="text-slate-400">Book classes, answer program questions, and provide membership information through DMs.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Local Services</h4>
                    <p className="text-slate-400">Schedule appointments, provide quotes, and answer service questions via social platforms.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
                <div className="space-y-4">
                  {[
                    'Increase social media conversions by 45%',
                    'Respond to DMs instantly 24/7',
                    'Handle multiple conversations simultaneously',
                    'Maintain consistent brand voice',
                    'Convert social followers into customers',
                    'Reduce social media management workload'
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
                    <h3 className="text-lg font-semibold text-white mb-2">Multi-Platform Management</h3>
                    <p className="text-slate-400">Handles DMs across Instagram, Facebook, and WhatsApp from one unified system.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Product Catalog Integration</h3>
                    <p className="text-slate-400">Accesses your product information to answer questions and process orders.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Lead Qualification</h3>
                    <p className="text-slate-400">Identifies and qualifies potential customers through social interactions.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Brand Voice Customization</h3>
                    <p className="text-slate-400">Maintains your unique brand personality and tone in all interactions.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Integration Options</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Instagram', 'Facebook', 'WhatsApp Business', 'Shopify', 'WooCommerce', 'Square', 'Stripe', 'PayPal'].map((integration) => (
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
              <h2 className="text-3xl font-bold text-white mb-6">Ready to Automate Your Social Media?</h2>
              <p className="text-xl text-slate-400 mb-8">
                Start converting social media followers into customers today.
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

export default SocialMediaDMBotServicePage;