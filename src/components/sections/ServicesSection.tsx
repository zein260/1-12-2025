import React, { useState } from 'react';
import { Bot, Calendar, MessageSquare, Share2, ChevronDown, ChevronUp } from 'lucide-react';

const ServicesSection = () => {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const services = [
    {
      icon: <Bot className="h-12 w-12 text-white" />,
      name: 'AI Lead Capture Bots',
      summary: 'Smart bots that engage visitors and qualify leads automatically.',
      description: 'Intelligent conversational AI that captures visitor information, qualifies prospects, and seamlessly integrates with your CRM system.',
      whatItDoes: 'Automatically engages website visitors, asks qualifying questions, captures contact information, and scores leads based on their responses and behavior.',
      howItWorks: [
        'Visitor lands on your website',
        'AI bot initiates conversation based on behavior',
        'Bot asks qualifying questions naturally',
        'Lead information is captured and scored',
        'Data is automatically synced to your CRM'
      ],
      useCase: 'A real estate company uses our AI bot to qualify potential buyers, capturing their budget, location preferences, and timeline, resulting in 300% more qualified leads.',
      integrations: ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho CRM', 'Airtable']
    },
    {
      icon: <Calendar className="h-12 w-12 text-white" />,
      name: 'AI Appointment Setter',
      summary: 'Automated scheduling that syncs with your calendar in real-time.',
      description: 'Intelligent appointment scheduling system that handles booking, rescheduling, and reminders automatically while preventing double-bookings.',
      whatItDoes: 'Manages your entire appointment booking process, from initial scheduling to follow-up reminders, with intelligent calendar management and conflict resolution.',
      howItWorks: [
        'Customer requests appointment via chat or form',
        'AI checks real-time calendar availability',
        'System presents available time slots',
        'Appointment is booked and confirmed',
        'Automated reminders are sent to both parties'
      ],
      useCase: 'A medical clinic reduced no-shows by 70% and eliminated double-bookings while allowing patients to book appointments 24/7 through our AI system.',
      integrations: ['Google Calendar', 'Outlook', 'Calendly', 'Acuity', 'Zoom']
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-white" />,
      name: 'AI Customer Support',
      summary: 'Instant support that resolves 85% of inquiries automatically.',
      description: '24/7 AI-powered customer support that handles common inquiries, creates tickets for complex issues, and escalates to human agents when needed.',
      whatItDoes: 'Provides instant responses to customer questions, troubleshoots common issues, processes returns/exchanges, and creates support tickets for complex problems.',
      howItWorks: [
        'Customer submits inquiry via chat or email',
        'AI analyzes the question and intent',
        'System provides instant solution or escalates',
        'Complex issues are routed to appropriate team',
        'All interactions are logged and analyzed'
      ],
      useCase: 'An e-commerce store reduced support costs by 60% while improving response times from hours to seconds, handling order tracking, returns, and product questions automatically.',
      integrations: ['Zendesk', 'Intercom', 'Freshdesk', 'Help Scout', 'Slack']
    },
    {
      icon: <Share2 className="h-12 w-12 text-white" />,
      name: 'Social Media AI DM Bot',
      summary: 'Automated responses across Instagram, Facebook, and WhatsApp.',
      description: 'Multi-platform AI bot that manages direct messages across social media channels, converting social interactions into sales opportunities.',
      whatItDoes: 'Monitors and responds to direct messages on social platforms, answers product questions, processes orders, and nurtures leads through social channels.',
      howItWorks: [
        'Customer sends DM on social platform',
        'AI bot responds instantly with relevant info',
        'Bot can process orders and bookings',
        'Conversations are tracked and analyzed',
        'Complex queries are escalated to human agents'
      ],
      useCase: 'A fitness brand increased social media conversions by 45% by automatically responding to Instagram DMs with class schedules, pricing, and booking links.',
      integrations: ['Instagram', 'Facebook Messenger', 'WhatsApp Business', 'Twitter', 'LinkedIn']
    }
  ];

  const toggleExpanded = (index: number) => {
    setExpandedService(expandedService === index ? null : index);
  };

  return (
    <section className="section services-cosmic-background relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="section-title">
          <h2 className="text-slate-100 text-5xl md:text-6xl font-bold">What AllyFlow Can Automate for You</h2>
          <p className="text-xl md:text-2xl text-slate-400 mt-6 max-w-4xl mx-auto leading-relaxed">
            Discover our comprehensive AI automation solutions designed to streamline your business operations and boost efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-12 sm:mt-16">
          {services.map((service, index) => (
            <div key={index} className="card p-4 sm:p-6 lg:p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-100 mb-2">{service.name}</h3>
                  <p className="text-sm sm:text-base text-slate-400">{service.summary}</p>
                </div>
              </div>

              <button
                onClick={() => toggleExpanded(index)}
                className="w-full flex items-center justify-between btn-hero-cta text-sm sm:text-base"
              >
                Learn More
                {expandedService === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>

              {expandedService === index && (
                <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6 animate-fadeIn">
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-slate-100 mb-2">What it does</h4>
                    <p className="text-sm sm:text-base text-slate-400">{service.whatItDoes}</p>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-slate-100 mb-2">How it works</h4>
                    <ol className="list-decimal list-inside space-y-1 text-sm sm:text-base text-slate-400">
                      {service.howItWorks.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-slate-100 mb-2">Example use case</h4>
                    <p className="text-sm sm:text-base text-slate-400">{service.useCase}</p>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-slate-100 mb-2">Integrations supported</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.integrations.map((integration, idx) => (
                        <span key={idx} className="bg-blue-500/20 text-blue-400 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                          {integration}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="btn-hero-cta w-full sm:w-auto">
                    Try It Now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;