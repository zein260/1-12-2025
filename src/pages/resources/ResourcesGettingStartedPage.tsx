import React from 'react';
import { ArrowRight, Users, MessageSquare } from 'lucide-react';
import ContactModal from '../../components/shared/ContactModal';

const ResourcesGettingStartedPage = () => {
  const [isContactModalOpen, setIsContactModalOpen] = React.useState(false);

  return (
    <>
      <main className="pt-20 bg-black text-white min-h-screen">
      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Getting Started With AllyFlow
            </h1>
            <p className="text-xl text-slate-400 mb-8">
              Ready to transform your business with AI? We make it simple.
            </p>
          </div>

          {/* Simple 3-Step Process */}
          <div className="space-y-12">
            {/* Step 1 */}
            <div className="card-outline-white p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                  1
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Reach Out to Us</h2>
                  <p className="text-slate-400 mt-1">Tell us about your business and goals</p>
                </div>
              </div>

              <div className="ml-18">
                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                  Contact our team and share your business challenges. Whether you need lead capture, customer support automation, appointment scheduling, or something completely custom - we want to understand your unique needs.
                </p>
                
                <div className="flex items-center space-x-4">
                  <MessageSquare className="h-6 w-6 text-blue-400" />
                  <span className="text-slate-300">Email us at operations@allyflowai.com</span>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="card-outline-white p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                  2
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">We'll Figure It Out Together</h2>
                  <p className="text-slate-400 mt-1">Custom strategy session for your business</p>
                </div>
              </div>

              <div className="ml-18">
                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                  Our AI specialists will analyze your business and create a tailored automation strategy. We'll identify the best opportunities for AI implementation and design a solution that fits your workflow, budget, and timeline.
                </p>
                
                <div className="flex items-center space-x-4">
                  <Users className="h-6 w-6 text-blue-400" />
                  <span className="text-slate-300">Free consultation with our AI experts</span>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="card-outline-white p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                  3
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">We Build Your Real AI Solutions</h2>
                  <p className="text-slate-400 mt-1">Custom development and implementation</p>
                </div>
              </div>

              <div className="ml-18">
                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                  Our team builds, tests, and deploys your custom AI solutions. From lead capture bots to complete automation workflows - we handle everything. You'll get real, working AI tools designed specifically for your business needs.
                </p>
                
                <div className="bg-slate-900/50 rounded-lg p-4 mt-6">
                  <h4 className="text-white font-semibold mb-3">What You Get:</h4>
                  <ul className="space-y-2 text-slate-300">
                    <li>• Custom AI tools built for your business</li>
                    <li>• Full integration with your existing systems</li>
                    <li>• Complete setup and testing</li>
                    <li>• Training and ongoing support</li>
                    <li>• Real results within 24-48 hours</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-slate-300 mb-8 text-lg">
              Let's discuss your business needs and build the perfect AI solution together.
            </p>
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="btn-hero-cta mx-auto"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </main>

    <ContactModal 
      isOpen={isContactModalOpen} 
      onClose={() => setIsContactModalOpen(false)} 
    />
    </>
  );
};


export default ResourcesGettingStartedPage;