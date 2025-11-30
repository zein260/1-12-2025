import React, { useState } from 'react';
import { Bot, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import GetStartedModal from '../../components/shared/GetStartedModal';
import ViewDemoModal from '../../components/shared/ViewDemoModal';

const LeadCaptureBotServicePage = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isViewDemoModalOpen, setIsViewDemoModalOpen] = useState(false);

  const otherServices = [
    { name: 'AI Support Assistant', href: '/services/ai-support-assistant', description: 'Answer FAQs and reduce support workload' },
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
                  <Bot className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                AI Lead Capture Bot
              </h1>
              <p className="text-xl text-slate-400 mb-8">
                Convert site visitors into qualified leads using intelligent chat automation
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
                  Our AI Lead Capture Bot engages website visitors in natural conversations, qualifying prospects automatically while they browse your site. Instead of losing potential customers to contact forms they never fill out, the bot proactively starts conversations and guides visitors through a personalized qualification process.
                </p>
                <p>
                  The system captures essential lead information, scores prospects based on their responses and behavior, then seamlessly integrates with your CRM to ensure your sales team can follow up with warm, qualified leads immediately. This transforms your website from a passive brochure into an active lead generation machine that works 24/7.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Use Cases</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Real Estate</h4>
                    <p className="text-slate-400">Qualify buyers by budget, location preferences, and timeline before scheduling property viewings.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">SaaS Companies</h4>
                    <p className="text-slate-400">Identify decision-makers, company size, and specific pain points to prioritize sales outreach.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Professional Services</h4>
                    <p className="text-slate-400">Screen potential clients for project scope, budget, and urgency before booking consultations.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">E-commerce</h4>
                    <p className="text-slate-400">Capture abandoned cart visitors and re-engage them with personalized product recommendations.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
                <div className="space-y-4">
                  {[
                    'Increase lead conversion rates by 300%',
                    'Qualify prospects automatically 24/7',
                    'Reduce sales team time spent on unqualified leads',
                    'Capture leads that would otherwise leave your site',
                    'Integrate seamlessly with your existing CRM',
                    'Provide instant responses to visitor questions'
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
                    <h3 className="text-lg font-semibold text-white mb-2">Smart Conversation Flow</h3>
                    <p className="text-slate-400">Adapts questions based on visitor behavior and responses for natural interactions.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Lead Scoring Algorithm</h3>
                    <p className="text-slate-400">Automatically scores leads based on qualification criteria you define.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Real-time CRM Sync</h3>
                    <p className="text-slate-400">Instantly pushes qualified leads to your CRM with complete conversation history.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Behavioral Triggers</h3>
                    <p className="text-slate-400">Initiates conversations based on time on page, scroll depth, or exit intent.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Integration Options</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho CRM', 'Airtable', 'Monday.com', 'ActiveCampaign', 'Mailchimp'].map((integration) => (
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
              <h2 className="text-3xl font-bold text-white mb-6">Ready to Capture More Leads?</h2>
              <p className="text-xl text-slate-400 mb-8">
                Start converting more website visitors into qualified prospects today.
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

export default LeadCaptureBotServicePage;