import React from 'react';
import { BrainCircuit, Bot, Database, Calendar, MessageSquare, Users, Briefcase, BookOpen, Stethoscope } from 'lucide-react';

const WhatWeDoSection = () => {
  return (
    <section id="what-we-do" className="section bg-black">
      <div className="container-custom">
        <div className="section-title">
          <h2>AI Business Automation Solutions</h2>
          <p className="section-subtitle">
            We create intelligent AI systems that automate repetitive tasks, enhance customer interactions, and help your business scale efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* Left Column - Main Value Prop */}
          <div className="flex flex-col justify-center">
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-24 h-24 bg-purple-200 rounded-full opacity-50 blur-xl"></div>
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-teal-200 rounded-full opacity-50 blur-xl"></div>
              
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-teal-500"></div>
                <div className="p-8">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 text-purple-600 mb-6">
                    <BrainCircuit size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Transform Your Operations</h3>
                  <p className="text-gray-600 mb-6">
                    Our AI solutions automate routine tasks, improve efficiency, and provide valuable insights to help your business thrive.
                  </p>
                  
                  <ul className="space-y-3">
                    {[
                      'Reduce operational costs by up to 30%',
                      'Free up your team for high-value work',
                      'Create consistent customer experiences',
                      'Scale operations without scaling headcount'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-teal-500 mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Services Grid */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-center">Our Core Services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <Bot className="h-8 w-8 text-purple-600" />,
                  title: 'Lead Capture Bots',
                  description: 'Smart bots that engage visitors, qualify leads, and feed data directly to your CRM.'
                },
                {
                  icon: <Database className="h-8 w-8 text-purple-600" />,
                  title: 'CRM Integration',
                  description: 'Seamless connections to popular CRMs like HubSpot, Pipedrive, Zoho, and Airtable.'
                },
                {
                  icon: <MessageSquare className="h-8 w-8 text-purple-600" />,
                  title: 'Support Automation',
                  description: 'AI-powered ticket management and customer support systems that resolve issues fast.'
                },
                {
                  icon: <Calendar className="h-8 w-8 text-purple-600" />,
                  title: 'Smart Scheduling',
                  description: 'Automated appointment setting with calendar sync and intelligent reminders.'
                }
              ].map((item, index) => (
                <div key={index} className="card p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="mb-4">{item.icon}</div>
                    <h4 className="font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Who We Help Section - Integrated */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12">Who We Help</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Briefcase className="h-10 w-10 text-purple-600" />,
                title: 'Small Businesses',
                description: 'Get enterprise-level automation without the enterprise price tag.'
              },
              {
                icon: <Users className="h-10 w-10 text-purple-600" />,
                title: 'Agencies',
                description: 'Scale your client services without scaling your team.'
              },
              {
                icon: <BookOpen className="h-10 w-10 text-purple-600" />,
                title: 'Coaches & Consultants',
                description: 'Focus on delivering transformation, not managing schedules.'
              },
              {
                icon: <Stethoscope className="h-10 w-10 text-purple-600" />,
                title: 'Medical Clinics',
                description: 'Enhance patient experience while reducing administrative burden.'
              }
            ].map((client, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                    {client.icon}
                  </div>
                </div>
                <h4 className="text-lg font-bold mb-2">{client.title}</h4>
                <p className="text-gray-600 text-sm">{client.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;