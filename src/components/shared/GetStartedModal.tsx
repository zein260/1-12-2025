import React, { useState } from 'react';
import { X, Mail, ArrowRight } from 'lucide-react';
import { CircuitLogo, CircuitIcon } from './CircuitLogo';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    needs: ''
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
    setFormData({ email: '', needs: '' });
    setIsSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-black border border-white/20 rounded-xl max-w-md w-full relative mx-2 sm:mx-0">
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/70 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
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
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Get Started with AllyFlow</h2>
                <p className="text-sm sm:text-base text-white/70">
                  Tell us about your automation needs and we'll get you set up in 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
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
                  <label htmlFor="needs" className="block text-sm font-medium text-white mb-2">
                    What would you like to automate?
                  </label>
                  <textarea
                    id="needs"
                    required
                    rows={4}
                    value={formData.needs}
                    onChange={(e) => setFormData({ ...formData, needs: e.target.value })}
                    className="w-full px-3 sm:px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white/40 resize-none text-sm sm:text-base"
                    placeholder="Tell us about your business and what processes you'd like to automate..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-hero-cta bg-white text-black hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CircuitIcon className="w-5 h-5 text-black" />
                  {isSubmitting ? (
                    'Submitting...'
                  ) : (
                    <>
                      <span>Get Started</span>
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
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
                We've received your request and will contact you within 24 hours to discuss your automation needs.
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

export default GetStartedModal;