import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { CircuitLogo } from '../shared/CircuitLogo';
import GetStartedModal from '../shared/GetStartedModal';
import ContactModal from '../shared/ContactModal';
import ViewDemoModal from '../shared/ViewDemoModal';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isMobileResourcesOpen, setIsMobileResourcesOpen] = useState(false);
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isViewDemoModalOpen, setIsViewDemoModalOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services', hasDropdown: true },
    { name: 'Resources', href: '/resources', hasDropdown: true },
    { name: 'Pricing', href: '/pricing' },
  ];

  const services = [
    { name: 'Lead Capture Bot', href: '/services/lead-capture-bot', description: 'Convert site visitors into leads using smart chat' },
    { name: 'AI Support Assistant', href: '/services/ai-support-assistant', description: 'Answer FAQs and reduce support workload' },
    { name: 'Appointment Scheduler', href: '/services/appointment-scheduler', description: 'Let clients book via AI chat, synced with your calendar' },
    { name: 'AI Social Media DM Bot', href: '/services/social-media-dm-bot', description: 'Handle Instagram, FB, and WhatsApp DMs with AI' },
    { name: 'Website Creation', href: '/services/website-creation', description: 'Get a fast, professional site with built-in AI tools' },
  ];

  const resources = [
    { name: 'FAQs', href: '/resources/faqs', description: 'Frequently asked questions' },
    { name: 'Blog', href: '/resources/blog', description: 'AI insights & automation tips' },
    { name: 'Getting Started', href: '/resources/getting-started', description: 'Setup guides and tutorials' },
    { name: 'AI Use Cases', href: '/resources/use-cases', description: 'Industry-specific examples' },
    { name: 'AI Glossary', href: '/resources/glossary', description: 'AI terms and definitions' },
  ];

  const rightNavigation = [
    { name: 'Get started', type: 'getstarted' },
  ];

  const isActive = (href: string) => location.pathname === href;

  const handleRightNavClick = (type: string) => {
    if (type === 'contact') {
      setIsContactModalOpen(true);
    } else if (type === 'demo') {
      setIsViewDemoModalOpen(true);
    } else if (type === 'getstarted') {
      setIsGetStartedModalOpen(true);
    }
  };

  const handleServicesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsServicesDropdownOpen(!isServicesDropdownOpen);
    setIsResourcesDropdownOpen(false);
  };

  const handleResourcesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResourcesDropdownOpen(!isResourcesDropdownOpen);
    setIsServicesDropdownOpen(false);
  };

  const handleMobileServicesClick = () => {
    setIsMobileServicesOpen(!isMobileServicesOpen);
    setIsMobileResourcesOpen(false);
  };

  const handleMobileResourcesClick = () => {
    setIsMobileResourcesOpen(!isMobileResourcesOpen);
    setIsMobileServicesOpen(false);
  };
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary-bg/95 backdrop-blur-sm border-b border-primary-border">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* AllyFlow Logo - Top Left */}
          <Link to="/" className="flex items-center space-x-3" aria-label="AllyFlow Home">
            <CircuitLogo size="small" />
          </Link>

          <div className="hidden md:flex items-center justify-between flex-1 ml-6">
            {/* Left Navigation - Close to Logo */}
            <nav className="flex items-center space-x-6">
              {navigation.map((item) => (
                <div key={item.name} className="relative">
                  {item.hasDropdown ? (
                    <button
                      onClick={item.name === 'Services' ? handleServicesClick : handleResourcesClick}
                      className={`flex items-center space-x-1 text-base font-medium transition-colors duration-300 ${
                        isActive(item.href) || (item.name === 'Services' && isServicesDropdownOpen) || (item.name === 'Resources' && isResourcesDropdownOpen)
                          ? 'text-slate-100'
                          : 'text-slate-300 hover:text-slate-100'
                      }`}
                      aria-expanded={item.name === 'Services' ? isServicesDropdownOpen : isResourcesDropdownOpen}
                      aria-haspopup="true"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                        (item.name === 'Services' && isServicesDropdownOpen) || (item.name === 'Resources' && isResourcesDropdownOpen) ? 'rotate-180' : ''
                      }`} />
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      className={`text-base font-medium transition-colors duration-300 ${
                        isActive(item.href)
                          ? 'text-slate-100'
                          : 'text-slate-300 hover:text-slate-100'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Navigation - Close to Top Right */}
            <nav className="flex items-center space-x-2">
              {rightNavigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleRightNavClick(item.type)}
                  className={`${
                    item.type === 'getstarted'
                      ? 'btn-hero-cta px-8 py-4 text-lg'
                      : 'text-slate-300 hover:text-slate-100 text-sm font-medium transition-colors duration-300 flex items-center space-x-2'
                  }`}
                  aria-label={item.name}
                >
                  <span>{item.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Services Dropdown */}
          {isServicesDropdownOpen && (
            <div className="absolute top-full left-0 right-0 bg-primary-bg/95 backdrop-blur-sm border-b border-primary-border shadow-lg">
              <div className="container-custom py-4">
                <div className="max-w-xl">
                  <div className="space-y-3">
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        to={service.href}
                        onClick={() => setIsServicesDropdownOpen(false)}
                        className="block p-2 rounded-lg hover:bg-white/5 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-white font-medium group-hover:text-slate-200 text-sm">{service.name}</h3>
                            <p className="text-slate-400 text-xs mt-1">{service.description}</p>
                          </div>
                          <div className="text-slate-400 group-hover:translate-x-1 transition-transform text-sm">→</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Resources Dropdown */}
          {isResourcesDropdownOpen && (
           <div className="absolute top-full left-0 right-0 bg-primary-bg/95 backdrop-blur-sm border-b border-primary-border shadow-lg">
              <div className="container-custom py-4">
                <div className="max-w-xl">
                  <div className="space-y-3">
                    {resources.map((resource) => (
                      <Link
                        key={resource.name}
                        to={resource.href}
                        onClick={() => setIsResourcesDropdownOpen(false)}
                        className="block p-2 rounded-lg hover:bg-white/5 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-white font-medium group-hover:text-slate-200 text-sm">{resource.name}</h3>
                            <p className="text-slate-400 text-xs mt-1">{resource.description}</p>
                          </div>
                          <div className="text-slate-400 group-hover:translate-x-1 transition-transform text-sm">→</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
           className="md:hidden p-3 text-slate-100 hover:text-slate-400 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
           aria-label="Toggle mobile menu"
           aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-700/50 bg-primary-bg/95 backdrop-blur-sm">
            <nav className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.hasDropdown ? (
                    <>
                      <button
                        onClick={item.name === 'Services' ? handleMobileServicesClick : handleMobileResourcesClick}
                        className="w-full flex items-center justify-between py-4 px-4 text-base font-medium text-slate-300 hover:text-slate-100 transition-colors min-h-[44px]"
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={`h-4 w-4 transition-transform ${
                          (item.name === 'Services' && isMobileServicesOpen) || (item.name === 'Resources' && isMobileResourcesOpen) ? 'rotate-180' : ''
                        }`} />
                      </button>
                      {((item.name === 'Services' && isMobileServicesOpen) || (item.name === 'Resources' && isMobileResourcesOpen)) && (
                        <div className="ml-4 space-y-1 pb-2">
                          {(item.name === 'Services' ? services : resources).map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.href}
                              onClick={() => {
                                setIsMenuOpen(false);
                                setIsMobileServicesOpen(false);
                                setIsMobileResourcesOpen(false);
                              }}
                              className="block py-3 px-4 text-sm text-slate-400 hover:text-slate-200 transition-colors min-h-[44px] flex items-center"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-4 px-4 text-base font-medium transition-colors duration-300 min-h-[44px] flex items-center ${
                        isActive(item.href)
                          ? 'text-slate-100'
                          : 'text-slate-300 hover:text-slate-100'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              {rightNavigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleRightNavClick(item.type);
                  }}
                  className={`mx-4 mt-2 ${
                    item.type === 'getstarted'
                      ? 'btn-hero-cta w-full'
                      : 'text-slate-300 hover:text-slate-100 text-base font-medium transition-colors duration-300 text-center flex items-center justify-center space-x-2 min-h-[44px]'
                  }`}
                >
                  <span>{item.name}</span>
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      <GetStartedModal 
        isOpen={isGetStartedModalOpen} 
        onClose={() => setIsGetStartedModalOpen(false)} 
      />
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
      <ViewDemoModal 
        isOpen={isViewDemoModalOpen} 
        onClose={() => setIsViewDemoModalOpen(false)} 
      />
    </header>
  );
};

export default Header;