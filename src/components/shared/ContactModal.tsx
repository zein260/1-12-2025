import React, { useState } from 'react';
import { X, Mail, ArrowRight } from 'lucide-react';
import { CircuitLogo, CircuitIcon } from './CircuitLogo';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
    setIsSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-black border border-white/20 rounded-xl max-w-md w-full relative mx-2 sm:mx-0 max-h-[95vh] overflow-y-auto">
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/70 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center z-10"
        >
          <X size={24} />
        </button>

        <div className="p-4 sm:p-6 lg:p-8">
          {!isSubmitted ? (
            <>
              <div className="text-center mb-6 sm:mb-8">
                <div className="flex justify-center mb-4">
                  <CircuitLogo size="medium" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Contact AllyFlow</h2>
                <p className="text-sm sm:text-base text-white/70">
                  Get in touch with our team to discuss your automation needs.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 sm:px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white/40 text-sm sm:text-base min-h-[44px]"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 sm:px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white/40 text-sm sm:text-base min-h-[44px]"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-white mb-2">
                    Company (Optional)
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3 sm:px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white/40 text-sm sm:text-base min-h-[44px]"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-white mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3 sm:px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 text-sm sm:text-base min-h-[44px]"
                  >
                    <option value="">Select a service</option>
                    <option value="lead-capture">AI Lead Capture</option>
                    <option value="customer-support">AI Customer Support</option>
                    <option value="appointment-setter">AI Appointment Setter</option>
                    <option value="social-media-bot">Social Media AI Bot</option>
                    <option value="custom">Custom Solution</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 sm:px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white/40 resize-none text-sm sm:text-base"
                    placeholder="Tell us about your project and how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-hero-cta bg-white text-black hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CircuitIcon className="w-5 h-5 text-black" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <CircuitLogo size="medium" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">Thank You!</h2>
              <p className="text-sm sm:text-base text-white/70 mb-6">
                We've received your message and will get back to you within 24 hours.
              </p>
              <button
                onClick={handleClose}
                className="btn-hero-cta bg-white text-black hover:bg-white/90 w-full sm:w-auto"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;