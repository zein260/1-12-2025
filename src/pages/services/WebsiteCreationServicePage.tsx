import React, { useState } from 'react';
import { Globe, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import GetStartedModal from '../../components/shared/GetStartedModal';
import ViewDemoModal from '../../components/shared/ViewDemoModal';

const WebsiteCreationServicePage = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isViewDemoModalOpen, setIsViewDemoModalOpen] = useState(false);

  const otherServices = [
    { name: 'Lead Capture Bot', href: '/services/lead-capture-bot', description: 'Convert site visitors into leads using smart chat' },
    { name: 'AI Support Assistant', href: '/services/ai-support-assistant', description: 'Answer FAQs and reduce support workload' },
    { name: 'Appointment Scheduler', href: '/services/appointment-scheduler', description: 'Let clients book via AI chat, synced with your calendar' },
    { name: 'AI Social Media DM Bot', href: '/services/social-media-dm-bot', description: 'Handle Instagram, FB, and WhatsApp DMs with AI' },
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
                  <Globe className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Website Creation
              </h1>
              <p className="text-xl text-slate-400 mb-8">
                Get a fast, professional site with built-in AI tools and automation
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                  Our Website Creation service builds fast, professional websites with built-in AI automation tools. Unlike traditional web design, every site comes pre-integrated with your choice of AI services - lead capture bots, appointment scheduling, customer support, or social media automation.
                </p>
                <p>
                  We create modern, mobile-responsive websites optimized for conversions and user experience. Each site is built with clean code, fast loading times, and SEO best practices, while seamlessly incorporating AI tools that work immediately upon launch. This means you get both a beautiful website and powerful automation in one integrated solution.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Use Cases</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">New Businesses</h4>
                    <p className="text-slate-400">Launch with a professional website and AI automation from day one.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Service Providers</h4>
                    <p className="text-slate-400">Showcase services while automating lead capture and appointment booking.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">E-commerce</h4>
                    <p className="text-slate-400">Build online stores with integrated AI customer support and social media automation.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Existing Businesses</h4>
                    <p className="text-slate-400">Modernize outdated websites with AI-powered features and better performance.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
                <div className="space-y-4">
                  {[
                    'Professional website with AI tools included',
                    'Fast loading times and mobile optimization',
                    'SEO-optimized for better search rankings',
                    'Integrated lead capture and automation',
                    'Custom design matching your brand',
                    'Ongoing support and maintenance included'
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
                    <h3 className="text-lg font-semibold text-white mb-2">Custom Design</h3>
                    <p className="text-slate-400">Tailored design that reflects your brand identity and business goals.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">AI Integration Options</h3>
                    <p className="text-slate-400">Choose from lead capture, support, scheduling, or social media automation.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Performance Optimization</h3>
                    <p className="text-slate-400">Fast loading times, mobile responsiveness, and SEO optimization included.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Content Management</h3>
                    <p className="text-slate-400">Easy-to-use content management system for updates and maintenance.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Available AI Integrations</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Lead Capture Bot',
                    'AI Support Assistant', 
                    'Appointment Scheduler',
                    'Social Media DM Bot',
                    'CRM Integration',
                    'Email Automation',
                    'Analytics Dashboard',
                    'Custom AI Solutions'
                  ].map((integration) => (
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
              <h2 className="text-3xl font-bold text-white mb-6">Ready to Launch Your AI-Powered Website?</h2>
              <p className="text-xl text-slate-400 mb-8">
                Get a professional website with built-in AI automation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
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

export default WebsiteCreationServicePage;