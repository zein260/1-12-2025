import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';

const FAQSection = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "How quickly can AllyFlow be set up for my business?",
      answer: "AllyFlow can typically be set up within 24-48 hours. Our team handles the entire integration process, including connecting to your existing CRM, website, and communication channels. You'll receive a dedicated onboarding specialist who will guide you through the setup and ensure everything is working perfectly before going live."
    },
    {
      question: "What CRM systems does AllyFlow integrate with?",
      answer: "AllyFlow integrates with all major CRM platforms including HubSpot, Salesforce, Pipedrive, Zoho CRM, Airtable, and many others. We also offer custom integrations for proprietary systems. Our API is flexible and can connect to virtually any system that accepts data inputs."
    },
    {
      question: "How accurate is the AI in understanding customer inquiries?",
      answer: "Our AI has a 95% accuracy rate in understanding and responding to customer inquiries. It's trained on millions of business conversations and continuously learns from interactions. For complex queries it can't handle, the system seamlessly escalates to human agents while maintaining context."
    },
    {
      question: "Can I customize the AI's responses and personality?",
      answer: "Absolutely! You can fully customize your AI's personality, tone, responses, and behavior to match your brand voice. You can set specific responses for common questions, define escalation rules, and even adjust the AI's communication style for different customer segments."
    },
    {
      question: "What happens if the AI can't answer a customer's question?",
      answer: "When the AI encounters a question it can't confidently answer, it automatically escalates to your human team while preserving the entire conversation context. Customers experience a seamless handoff, and your team gets all the background information needed to provide excellent service."
    },
    {
      question: "Is my customer data secure with AllyFlow?",
      answer: "Yes, security is our top priority. AllyFlow is SOC 2 compliant, uses enterprise-grade encryption, and follows strict data protection protocols. We're also GDPR compliant and can sign custom data processing agreements. Your data is never shared with third parties or used to train other models."
    },
    {
      question: "How much can I expect to save with AllyFlow?",
      answer: "Most businesses see a 30-60% reduction in operational costs within the first 3 months. This comes from reduced staffing needs for routine inquiries, increased lead conversion rates, and improved efficiency. The average ROI is 300% within the first year."
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes! We offer a 14-day free trial with full access to all features. No credit card required. During the trial, you'll get dedicated support to help you set up and optimize the system for your specific needs. Most businesses see results within the first week."
    }
  ];

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <section className="section bg-primary-bg relative overflow-hidden">
      {/* Enhanced Spline Animation Background */}
      <div className="absolute inset-0 w-full h-full opacity-50 z-0">
        <spline-viewer 
          url="https://prod.spline.design/eBWK6RkLihsdjqWj/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        ></spline-viewer>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="section-title">
          <h2 className="text-slate-100 text-5xl md:text-6xl font-bold">Frequently Asked Questions</h2>
          <p className="text-xl md:text-2xl text-slate-400 mt-6 max-w-4xl mx-auto leading-relaxed">
            Get answers to common questions about AllyFlow's AI automation services.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mt-16">
          {/* FAQ List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-transparent hover:bg-transparent"
                >
                  <h3 className="text-lg font-semibold text-slate-100 pr-4">{faq.question}</h3>
                  {expandedFAQ === index ? (
                    <ChevronUp className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  )}
                </button>
                
                {expandedFAQ === index && (
                  <div className="px-6 pb-6">
                    <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;