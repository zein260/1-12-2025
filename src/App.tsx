import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PreviewProvider } from './contexts/PreviewContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CookieConsent from './components/shared/CookieConsent';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';
import DemosPage from './pages/DemosPage';
import FAQsPage from './pages/FAQsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import ChatManagement from './components/admin/ChatManagement';
import NotFoundPage from './pages/NotFoundPage';
import LeadCaptureDemoPage from './pages/LeadCaptureDemoPage';
import CustomerSupportDemoPage from './pages/CustomerSupportDemoPage';
import AppointmentSetterDemoPage from './pages/AppointmentSetterDemoPage';
import SocialMediaBotDemoPage from './pages/SocialMediaBotDemoPage';
import LeadCaptureBotServicePage from './pages/services/LeadCaptureBotServicePage';
import AISupportAssistantServicePage from './pages/services/AISupportAssistantServicePage';
import AppointmentSchedulerServicePage from './pages/services/AppointmentSchedulerServicePage';
import SocialMediaDMBotServicePage from './pages/services/SocialMediaDMBotServicePage';
import WebsiteCreationServicePage from './pages/services/WebsiteCreationServicePage';
import ResourcesFAQsPage from './pages/resources/ResourcesFAQsPage';
import ResourcesBlogPage from './pages/resources/ResourcesBlogPage';
import ResourcesGettingStartedPage from './pages/resources/ResourcesGettingStartedPage';
import ResourcesUseCasesPage from './pages/resources/ResourcesUseCasesPage';
import ResourcesGlossaryPage from './pages/resources/ResourcesGlossaryPage';

function App() {
  return (
    <Router>
      <PreviewProvider>
        <div className="min-h-screen bg-black text-white">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/demos" element={<DemosPage />} />
            <Route path="/demos/lead-capture" element={<LeadCaptureDemoPage />} />
            <Route path="/demos/customer-support" element={<CustomerSupportDemoPage />} />
            <Route path="/demos/appointment-setter" element={<AppointmentSetterDemoPage />} />
            <Route path="/demos/social-media-bot" element={<SocialMediaBotDemoPage />} />
            <Route path="/services/lead-capture-bot" element={<LeadCaptureBotServicePage />} />
            <Route path="/services/ai-support-assistant" element={<AISupportAssistantServicePage />} />
            <Route path="/services/appointment-scheduler" element={<AppointmentSchedulerServicePage />} />
            <Route path="/services/social-media-dm-bot" element={<SocialMediaDMBotServicePage />} />
            <Route path="/services/website-creation" element={<WebsiteCreationServicePage />} />
            <Route path="/resources/faqs" element={<ResourcesFAQsPage />} />
            <Route path="/resources/blog" element={<ResourcesBlogPage />} />
            <Route path="/resources/getting-started" element={<ResourcesGettingStartedPage />} />
            <Route path="/resources/use-cases" element={<ResourcesUseCasesPage />} />
            <Route path="/resources/glossary" element={<ResourcesGlossaryPage />} />
            <Route path="/faqs" element={<FAQsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/admin/chat" element={<ChatManagement />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
          <CookieConsent />
        </div>
      </PreviewProvider>
    </Router>
  );
}

export default App;