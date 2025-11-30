import React, { useState } from 'react';
import { Calendar, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import GetStartedModal from '../../components/shared/GetStartedModal';
import ViewDemoModal from '../../components/shared/ViewDemoModal';

const AppointmentSchedulerServicePage = () => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isViewDemoModalOpen, setIsViewDemoModalOpen] = useState(false);

  const otherServices = [
    { name: 'Lead Capture Bot', href: '/services/lead-capture-bot', description: 'Convert site visitors into leads using smart chat' },
    { name: 'AI Support Assistant', href: '/services/ai-support-assistant', description: 'Answer FAQs and reduce support workload' },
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
                  <Calendar className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                AI Appointment Scheduler
              </h1>
              <p className="text-xl text-slate-400 mb-8">
                Let clients book via AI chat, synced with your calendar automatically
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
                  Our AI Appointment Scheduler handles the entire booking process through natural conversation, checking your real-time calendar availability and confirming appointments instantly. Clients can book, reschedule, or cancel appointments through chat without any back-and-forth emails or phone calls.
                </p>
                <p>
                  The system integrates seamlessly with your existing calendar platforms, automatically blocks time slots, sends confirmations and reminders, and even handles time zone conversions. This eliminates double-bookings, reduces no-shows by 70%, and provides a professional booking experience that works 24/7.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Use Cases</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Healthcare Clinics</h4>
                    <p className="text-slate-400">Allow patients to book appointments, check availability, and receive automated reminders.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Consultants & Coaches</h4>
                    <p className="text-slate-400">Schedule discovery calls, strategy sessions, and follow-up meetings automatically.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Service Businesses</h4>
                    <p className="text-slate-400">Book maintenance appointments, consultations, and service calls with calendar sync.</p>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Sales Teams</h4>
                    <p className="text-slate-400">Schedule demos, qualification calls, and follow-up meetings with prospects.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
                <div className="space-y-4">
                  {[
                    'Reduce no-shows by 70% with automated reminders',
                    'Eliminate double-bookings with real-time sync',
                    'Allow 24/7 appointment booking',
                    'Handle rescheduling and cancellations automatically',
                    'Integrate with existing calendar systems',
                    'Provide professional booking experience'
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
                    <h3 className="text-lg font-semibold text-white mb-2">Real-time Calendar Sync</h3>
                    <p className="text-slate-400">Instantly checks availability across all your connected calendars.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Automated Reminders</h3>
                    <p className="text-slate-400">Sends confirmation emails and reminder notifications to reduce no-shows.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Time Zone Intelligence</h3>
                    <p className="text-slate-400">Automatically handles time zone conversions for global clients.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Flexible Rescheduling</h3>
                    <p className="text-slate-400">Allows clients to reschedule or cancel appointments through chat.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-white mb-6">Integration Options</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Google Calendar', 'Outlook', 'Calendly', 'Acuity', 'Zoom', 'Microsoft Teams', 'Apple Calendar', 'iCloud'].map((integration) => (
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
              <h2 className="text-3xl font-bold text-white mb-6">Ready to Automate Your Scheduling?</h2>
              <p className="text-xl text-slate-400 mb-8">
                Start providing seamless appointment booking experiences today.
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

export default AppointmentSchedulerServicePage;