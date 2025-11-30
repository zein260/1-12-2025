import React from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import GetStartedModal from '../../components/shared/GetStartedModal';

const ResourcesUseCasesPage = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = React.useState(false);

  const useCases = [
    {
      industry: 'SaaS Companies',
      description: 'Software companies use AllyFlow to qualify leads, provide technical support, and schedule product demos automatically.',
      benefits: [
        'Qualify leads based on company size and budget',
        'Provide instant technical support and documentation',
        'Schedule product demos with sales team',
        'Reduce support ticket volume by 60%'
      ],
      testimonial: {
        quote: "AllyFlow helped us scale from 100 to 1000 customers without hiring additional support staff.",
        author: "Sarah Chen, CTO at TechFlow"
      },
      relevantServices: [
        { name: 'Lead Capture Bot', href: '/services/lead-capture-bot' },
        { name: 'AI Support Assistant', href: '/services/ai-support-assistant' }
      ]
    },
    {
      industry: 'Healthcare & Medical Clinics',
      description: 'Medical practices streamline patient interactions, appointment booking, and basic health inquiries while maintaining HIPAA compliance.',
      benefits: [
        'Automated appointment scheduling and reminders',
        'Handle basic health questions and triage',
        'Insurance verification and billing support',
        'Reduce no-shows by 70%'
      ],
      testimonial: {
        quote: "Our patients love the 24/7 booking system, and we've eliminated double-bookings completely.",
        author: "Dr. Michael Rodriguez, Family Practice"
      },
      relevantServices: [
        { name: 'Appointment Scheduler', href: '/services/appointment-scheduler' },
        { name: 'AI Support Assistant', href: '/services/ai-support-assistant' }
      ]
    },
    {
      industry: 'E-commerce & Retail',
      description: 'Online stores use AI to handle customer inquiries, process orders, manage returns, and provide personalized shopping experiences.',
      benefits: [
        'Answer product questions and provide recommendations',
        'Process orders and track shipments',
        'Handle returns and exchanges automatically',
        'Increase conversion rates by 45%'
      ],
      testimonial: {
        quote: "Our AI handles 85% of customer inquiries instantly, letting our team focus on complex issues.",
        author: "Lisa Park, E-commerce Director"
      },
      relevantServices: [
        { name: 'AI Support Assistant', href: '/services/ai-support-assistant' },
        { name: 'Social Media DM Bot', href: '/services/social-media-dm-bot' }
      ]
    },
    {
      industry: 'Professional Services',
      description: 'Consultants, lawyers, and agencies automate client intake, appointment scheduling, and initial consultations.',
      benefits: [
        'Screen potential clients and gather requirements',
        'Schedule consultations and discovery calls',
        'Provide service information and pricing',
        'Reduce administrative workload by 50%'
      ],
      testimonial: {
        quote: "AllyFlow pre-qualifies our leads so we only spend time with serious prospects.",
        author: "James Wilson, Marketing Consultant"
      },
      relevantServices: [
        { name: 'Lead Capture Bot', href: '/services/lead-capture-bot' },
        { name: 'Appointment Scheduler', href: '/services/appointment-scheduler' }
      ]
    },
    {
      industry: 'Fitness & Wellness',
      description: 'Gyms, studios, and wellness centers automate class bookings, membership inquiries, and customer engagement.',
      benefits: [
        'Book classes and personal training sessions',
        'Answer membership and pricing questions',
        'Send workout tips and motivation',
        'Increase member engagement by 60%'
      ],
      testimonial: {
        quote: "Our members can book classes anytime, and our Instagram DM bot keeps them engaged daily.",
        author: "Maria Santos, Fitness Studio Owner"
      },
      relevantServices: [
        { name: 'Appointment Scheduler', href: '/services/appointment-scheduler' },
        { name: 'Social Media DM Bot', href: '/services/social-media-dm-bot' }
      ]
    },
    {
      industry: 'Real Estate',
      description: 'Real estate agents and agencies use AI to qualify buyers, schedule property viewings, and provide market information.',
      benefits: [
        'Qualify buyers by budget and preferences',
        'Schedule property viewings automatically',
        'Provide market data and property information',
        'Generate 200% more qualified leads'
      ],
      testimonial: {
        quote: "I close more deals because AllyFlow only sends me buyers who are ready and qualified.",
        author: "Robert Kim, Real Estate Agent"
      },
      relevantServices: [
        { name: 'Lead Capture Bot', href: '/services/lead-capture-bot' },
        { name: 'Appointment Scheduler', href: '/services/appointment-scheduler' }
      ]
    },
    {
      industry: 'Restaurants & Food Service',
      description: 'Restaurants automate reservations, handle menu questions, and manage delivery inquiries across multiple channels.',
      benefits: [
        'Take reservations and manage waitlists',
        'Answer menu and dietary questions',
        'Handle delivery and pickup orders',
        'Increase table turnover by 25%'
      ],
      testimonial: {
        quote: "Our AI handles reservations 24/7, and customers love getting instant answers about our menu.",
        author: "Chef Antonio Rossi, Italian Bistro"
      },
      relevantServices: [
        { name: 'Appointment Scheduler', href: '/services/appointment-scheduler' },
        { name: 'Social Media DM Bot', href: '/services/social-media-dm-bot' }
      ]
    },
    {
      industry: 'Financial Services',
      description: 'Financial advisors and firms use AI to handle client inquiries, schedule consultations, and provide basic financial information.',
      benefits: [
        'Screen potential clients and gather financial info',
        'Schedule financial planning consultations',
        'Provide basic investment information',
        'Increase consultation bookings by 150%'
      ],
      testimonial: {
        quote: "AllyFlow helps us identify serious investors and schedule meetings more efficiently.",
        author: "David Thompson, Financial Advisor"
      },
      relevantServices: [
        { name: 'Lead Capture Bot', href: '/services/lead-capture-bot' },
        { name: 'Appointment Scheduler', href: '/services/appointment-scheduler' }
      ]
    }
  ];

  return (
    <>
    <main className="pt-20 bg-black text-white min-h-screen">
      <div className="container-custom py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              AI Use Cases by Industry
            </h1>
            <p className="text-xl text-slate-400">
              Discover how businesses across different industries use AllyFlow to automate operations and drive growth
            </p>
          </div>

          {/* Use Cases */}
          <div className="space-y-12">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 p-8">
                {/* Industry Header */}
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white">{useCase.industry}</h2>
                </div>

                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                  {useCase.description}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Benefits */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Key Benefits</h3>
                    <ul className="space-y-3">
                      {useCase.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-slate-300">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-slate-900/50 rounded-lg p-6">
                    <blockquote className="text-slate-300 italic mb-4">
                      "{useCase.testimonial.quote}"
                    </blockquote>
                    <cite className="text-slate-400 text-sm">
                      — {useCase.testimonial.author}
                    </cite>
                  </div>
                </div>

                {/* Relevant Services */}
                <div className="mt-8 pt-6 border-t border-slate-700/50">
                  <h4 className="text-white font-semibold mb-4">Recommended Services:</h4>
                  <div className="flex flex-wrap gap-3">
                    {useCase.relevantServices.map((service, idx) => (
                      <Link
                        key={idx}
                        to={service.href}
                        className="inline-flex items-center px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors group"
                      >
                        {service.name}
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Ready to Transform Your Industry?</h2>
            <p className="text-slate-300 mb-6">
              Join thousands of businesses already using AllyFlow to automate operations and drive growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsGetStartedModalOpen(true)}
                className="btn-hero-cta"
              >
                Get Started Today
              </button>
              <Link 
                to="/demos"
                className="btn-hero-cta"
              >
                View Demos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>

    <GetStartedModal 
      isOpen={isGetStartedModalOpen} 
      onClose={() => setIsGetStartedModalOpen(false)} 
    />
    </>
  );
};

export default ResourcesUseCasesPage;