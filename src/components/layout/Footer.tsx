import React from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary-bg text-slate-100 border-t border-primary-border">
      <div className="container-custom py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info with Modern Logo */}
          <div className="col-span-1 md:col-span-1">
            {/* Modern AllyFlow Logo for Footer */}
            <div className="flex flex-col mb-6">
              <div className="flex items-center space-x-2">
                {/* "Ally" Text */}
                <span 
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wide text-slate-100"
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
                  className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-wide text-slate-100"
                  style={{ 
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: '500',
                    letterSpacing: '0.03em'
                  }}
                >
                  Fl
                  {/* Custom "o" with Flow Icon */}
                  <span className="relative inline-block mx-1">
                    <span className="opacity-0">o</span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8">
                        {/* Outer ring */}
                        <div className="absolute inset-0 rounded-full border-2 border-slate-100 opacity-60"></div>
                        {/* Inner flowing dots */}
                        <div className="absolute top-0 left-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-x-1/2 animate-pulse"></div>
                        <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-x-1/2 animate-pulse delay-300"></div>
                        <div className="absolute left-0 top-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-y-1/2 animate-pulse delay-150"></div>
                        <div className="absolute right-0 top-1/2 w-1.5 h-1.5 bg-slate-100 rounded-full transform -translate-y-1/2 animate-pulse delay-450"></div>
                        {/* Center pulse */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-2 h-2 bg-slate-100 rounded-full animate-ping"></div>
                        </div>
                      </div>
                    </div>
                  </span>
                  w
                </span>
              </div>
              
              {/* Tagline directly under the logo */}
              <div className="-mt-1">
                <span 
                  className="text-xs sm:text-sm font-medium tracking-widest uppercase text-slate-400"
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
            
            <p className="text-sm sm:text-base text-slate-400 mb-4 sm:mb-6 leading-relaxed">
              Your AI partner in business automation, helping businesses streamline operations and boost productivity with intelligent solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-slate-100">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link to="/" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">Home</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">Services</Link></li>
              <li><Link to="/pricing" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">Pricing</Link></li>
              <li><Link to="/demos" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">Demos</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-slate-100">AI Solutions</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link to="/services" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">AI Lead Capture Bots</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">AI Customer Support</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">AI Appointment Setter</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-blue-500 transition-colors duration-300 text-sm sm:text-base lg:text-lg block py-1 min-h-[44px] flex items-center">Social Media AI DM Bot</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-slate-100">Contact Us</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start space-x-3 min-h-[44px]">
                <Mail size={16} className="text-slate-400 mt-1 flex-shrink-0" />
                <span className="text-slate-400 text-sm sm:text-base lg:text-lg">operations@allyflowai.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-border mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm sm:text-base">
              &copy; 2025 AllyFlow. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 lg:space-x-8 text-sm sm:text-base">
              <Link 
                to="/privacy-policy" 
                className="text-slate-400 hover:text-blue-500 transition-colors duration-300 min-h-[44px] flex items-center justify-center sm:justify-start"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms-of-service" 
                className="text-slate-400 hover:text-blue-500 transition-colors duration-300 min-h-[44px] flex items-center justify-center sm:justify-start"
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