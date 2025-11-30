import React from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info with Modern Logo */}
          <div className="col-span-1 md:col-span-1">
            {/* Modern AllyFlow Logo for Footer */}
            <div className="flex flex-col mb-4">
              <div className="relative">
                <div className="flex items-center space-x-1">
                  {/* "Ally" Text */}
                  <span 
                    className="text-4xl font-bold tracking-wide text-white"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      letterSpacing: '0.02em'
                    }}
                  >
                    Ally
                  </span>
                  
                  {/* "Flow" Text with Custom "o" */}
                  <span 
                    className="text-4xl font-medium tracking-wide text-navy-300"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '500',
                      letterSpacing: '0.03em'
                    }}
                  >
                    Fl
                    {/* Custom "o" with Flow Icon */}
                    <span className="relative inline-block mx-0.5">
                      <span className="opacity-0">o</span>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-6 h-6">
                          {/* Outer ring */}
                          <div className="absolute inset-0 rounded-full border-2 border-sky-400 opacity-60"></div>
                          {/* Inner flowing dots */}
                          <div className="absolute top-0 left-1/2 w-1 h-1 bg-sky-400 rounded-full transform -translate-x-1/2 animate-pulse"></div>
                          <div className="absolute bottom-0 left-1/2 w-1 h-1 bg-indigo-400 rounded-full transform -translate-x-1/2 animate-pulse delay-300"></div>
                          <div className="absolute left-0 top-1/2 w-1 h-1 bg-sky-300 rounded-full transform -translate-y-1/2 animate-pulse delay-150"></div>
                          <div className="absolute right-0 top-1/2 w-1 h-1 bg-indigo-300 rounded-full transform -translate-y-1/2 animate-pulse delay-450"></div>
                          {/* Center pulse */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-ping"></div>
                          </div>
                        </div>
                      </div>
                    </span>
                    w
                  </span>
                </div>
              </div>
              
              {/* Tagline directly under the logo with minimal spacing */}
              <div className="-mt-1">
                <span 
                  className="text-xs font-medium tracking-widest uppercase text-navy-400"
                  style={{ 
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.65rem',
                    letterSpacing: '0.1em'
                  }}
                >
                  AI Solutions
                </span>
              </div>
            </div>
            
            <p className="text-slate-400 mb-4">
              Your AI partner in business automation, helping businesses streamline operations and boost productivity with intelligent solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">Home</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">Services</Link></li>
              <li><Link to="/pricing" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">Pricing</Link></li>
              <li><Link to="/demos" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">Demos</Link></li>
              <li><Link to="/faqs" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">FAQs</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-4">AI Solutions</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">AI Lead Capture Bots & CRM Integration</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">AI Customer Support</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">AI Appointment Setter</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-sky-400 transition-colors duration-300">Social Media AI DM Bot</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-slate-400 mt-1 flex-shrink-0" />
                <span className="text-slate-400">operations@allyflowai.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-500 text-sm">
              &copy; 2023 AllyFlow. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link 
                to="/privacy-policy" 
                className="text-slate-400 hover:text-sky-400 transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms-of-service" 
                className="text-slate-400 hover:text-sky-400 transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;