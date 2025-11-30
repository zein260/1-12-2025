import React from 'react';
import { FileText, Users, Shield, AlertTriangle, Scale, Mail } from 'lucide-react';

const TermsOfServicePage = () => {
  return (
    <main className="pt-20 pb-16">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center">
                <FileText className="h-8 w-8 text-indigo-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Last updated: August 3, 2025
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Users className="h-6 w-6 text-indigo-600 mr-3" />
                Acceptance of Terms
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  By accessing and using AllyFlow's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
                <p>
                  These Terms of Service ("Terms") govern your use of our website located at allyflow.com and our AI automation services (the "Service") operated by AllyFlow.
                </p>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Shield className="h-6 w-6 text-indigo-600 mr-3" />
                Description of Service
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  AllyFlow provides AI-powered business automation solutions including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>AI Lead Capture Bots</li>
                  <li>CRM Integration & Automations</li>
                  <li>AI Customer Support Assistants</li>
                  <li>AI Appointment Setters</li>
                  <li>Custom AI automation solutions</li>
                </ul>
                <p>
                  We reserve the right to modify, suspend, or discontinue any part of our service at any time with reasonable notice.
                </p>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
                User Responsibilities
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  As a user of our services, you agree to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Use our services in compliance with applicable laws</li>
                  <li>Not use our services for illegal or unauthorized purposes</li>
                  <li>Not attempt to interfere with or disrupt our services</li>
                  <li>Respect intellectual property rights</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
                Payment Terms
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  Our services are provided on a subscription basis. Payment terms include:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Monthly or annual billing cycles as selected</li>
                  <li>Payment due in advance of service period</li>
                  <li>Automatic renewal unless cancelled</li>
                  <li>30-day notice required for cancellation</li>
                  <li>Refunds subject to our refund policy</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <AlertTriangle className="h-6 w-6 text-indigo-600 mr-3" />
                Limitation of Liability
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  To the maximum extent permitted by law, AllyFlow shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses.
                </p>
                <p>
                  Our total liability to you for any damages arising from or related to this agreement shall not exceed the amount paid by you to AllyFlow in the twelve (12) months preceding the event giving rise to the liability.
                </p>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
                Service Level Agreement
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  We strive to maintain high service availability and performance:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>99.99% uptime guarantee for our AI services</li>
                  <li>24/7 monitoring and support</li>
                  <li>Scheduled maintenance with advance notice</li>
                  <li>Service credits for downtime exceeding SLA</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
                Intellectual Property
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  The Service and its original content, features, and functionality are and will remain the exclusive property of AllyFlow and its licensors. The Service is protected by copyright, trademark, and other laws.
                </p>
                <p>
                  You retain ownership of any content you provide to our services, while granting us necessary rights to provide our services to you.
                </p>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
                Termination
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  Either party may terminate this agreement at any time:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You may cancel your subscription with 30 days notice</li>
                  <li>We may terminate for breach of these terms</li>
                  <li>We may terminate with 30 days notice for any reason</li>
                  <li>Upon termination, your access to services will cease</li>
                  <li>Data export available for 30 days after termination</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Scale className="h-6 w-6 text-indigo-600 mr-3" />
                Governing Law
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  These Terms shall be interpreted and governed by the laws of the jurisdiction in which AllyFlow operates, without regard to its conflict of law provisions.
                </p>
                <p>
                  Any disputes arising from these terms will be resolved through binding arbitration in accordance with the rules of the applicable arbitration association.
                </p>
              </div>
            </div>

            <div className="card p-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Mail className="h-6 w-6 text-indigo-600 mr-3" />
                Contact Information
              </h2>
              <div className="text-slate-600 dark:text-slate-300">
                <p>
                  If you have any questions about these Terms of Service, please contact us at:
                </p>
                <p className="mt-4">
                  <strong>Email:</strong> operations@allyflowai.com<br />
                  <strong>Address:</strong> AllyFlow Legal Team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TermsOfServicePage;