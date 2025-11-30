import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

const ResourcesFAQsPage = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const faqCategories = [
    { id: 'all', name: 'All' },
    { id: 'general', name: 'General' },
    { id: 'ai-tools', name: 'AI Tools' },
    { id: 'website-creation', name: 'Website Creation' },
    { id: 'pricing-billing', name: 'Pricing & Billing' },
    { id: 'integrations', name: 'Integrations' }
  ];

  const faqs = [
    {
      id: 'general-1',
      category: 'general',
      question: "What is AllyFlow and how does it work?",
      answer: "AllyFlow is an AI-powered automation platform that helps businesses streamline their operations through intelligent chatbots, appointment scheduling, customer support, and social media management. Our AI tools integrate seamlessly with your existing systems to automate repetitive tasks and improve customer engagement."
    },
    {
      id: 'general-2',
      category: 'general',
      question: "How quickly can I get started with AllyFlow?",
      answer: "Most businesses can be up and running within 24-48 hours. Our team handles the entire setup process, including integrations with your CRM, calendar, and other tools. You'll receive dedicated onboarding support to ensure everything works perfectly before going live."
    },
    {
      id: 'general-3',
      category: 'general',
      question: "Do I need technical knowledge to use AllyFlow?",
      answer: "No technical knowledge is required. AllyFlow is designed to be user-friendly with an intuitive interface. Our team handles all the technical setup, and we provide comprehensive training and ongoing support to ensure you can manage your AI tools effectively."
    },
    {
      id: 'ai-tools-1',
      category: 'ai-tools',
      question: "How accurate is the AI in understanding customer inquiries?",
      answer: "Our AI has a 95% accuracy rate in understanding and responding to customer inquiries. It's trained on millions of business conversations and continuously learns from interactions. For complex queries it can't handle, the system seamlessly escalates to human agents while maintaining context."
    },
    {
      id: 'ai-tools-2',
      category: 'ai-tools',
      question: "Can I customize the AI's responses and personality?",
      answer: "Absolutely! You can fully customize your AI's personality, tone, responses, and behavior to match your brand voice. You can set specific responses for common questions, define escalation rules, and adjust the AI's communication style for different customer segments."
    },
    {
      id: 'ai-tools-3',
      category: 'ai-tools',
      question: "What happens if the AI can't answer a customer's question?",
      answer: "When the AI encounters a question it can't confidently answer, it automatically escalates to your human team while preserving the entire conversation context. Customers experience a seamless handoff, and your team gets all the background information needed to provide excellent service."
    },
    {
      id: 'website-creation-1',
      category: 'website-creation',
      question: "What's included in the website creation service?",
      answer: "Our website creation service includes custom design, mobile optimization, SEO setup, fast loading times, and integration with your chosen AI tools. You'll get a professional website with built-in automation features like lead capture, appointment booking, or customer support - all working from day one."
    },
    {
      id: 'website-creation-2',
      category: 'website-creation',
      question: "Can I update my website content myself?",
      answer: "Yes! We provide an easy-to-use content management system that allows you to update text, images, and basic content without technical knowledge. For more complex changes, our team is available to help with ongoing maintenance and updates."
    },
    {
      id: 'pricing-billing-1',
      category: 'pricing-billing',
      question: "What are your pricing plans?",
      answer: "We offer three main plans: Launch (basic AI automation), Scale (multi-channel automation), and Dominate (full AI suite). Pricing varies based on your specific needs and integrations. Contact us for a custom quote tailored to your business requirements."
    },
    {
      id: 'pricing-billing-2',
      category: 'pricing-billing',
      question: "Is there a free trial available?",
      answer: "Yes! We offer a 14-day free trial with full access to all features. No credit card required. During the trial, you'll get dedicated support to help you set up and optimize the system for your specific needs."
    },
    {
      id: 'pricing-billing-3',
      category: 'pricing-billing',
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time with 30 days notice. We also offer pause options if you need to temporarily suspend service. There are no long-term contracts or cancellation fees."
    },
    {
      id: 'integrations-1',
      category: 'integrations',
      question: "What CRM systems do you integrate with?",
      answer: "We integrate with all major CRM platforms including HubSpot, Salesforce, Pipedrive, Zoho CRM, Airtable, Monday.com, and many others. We also offer custom integrations for proprietary systems through our flexible API."
    },
    {
      id: 'integrations-2',
      category: 'integrations',
      question: "How do calendar integrations work?",
      answer: "Our AI connects directly with Google Calendar, Outlook, Calendly, Acuity, and other scheduling platforms. It checks real-time availability, prevents double-bookings, sends confirmations, and handles rescheduling automatically while syncing with your existing calendar workflow."
    },
    {
      id: 'integrations-3',
      category: 'integrations',
      question: "Can you integrate with social media platforms?",
      answer: "Yes! Our Social Media AI DM Bot works with Instagram, Facebook Messenger, WhatsApp Business, and other platforms. It can handle direct messages, respond to comments, and manage social interactions while maintaining your brand voice."
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <main className="pt-20 bg-black text-white min-h-screen">
      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-slate-400">
              Find answers to common questions about AllyFlow's AI automation services
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-slate-800/30 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm sm:text-base min-h-[44px]"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8 justify-center sm:justify-start">
            {faqCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium transition-colors min-h-[44px] ${
                  activeCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-800/30 text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <div key={faq.id} className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50">
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-slate-700/20 transition-colors rounded-xl min-h-[44px]"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white pr-4">{faq.question}</h3>
                  {expandedFAQ === faq.id ? (
                    <ChevronUp className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  )}
                </button>
                
                {expandedFAQ === faq.id && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="text-slate-300 leading-relaxed text-sm sm:text-base">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-base sm:text-lg">No FAQs found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ResourcesFAQsPage;