import React from 'react';
import { Shield, Eye, Database, Lock, Mail, Calendar } from 'lucide-react';

const PrivacyPolicyPage = () => {
  return (
    <main className="pt-20 pb-16">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-sky-100 dark:bg-sky-900 rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-sky-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Last updated: August 3, 2025
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Eye className="h-6 w-6 text-sky-600 mr-3" />
                Information We Collect
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  At AllyFlow, we collect information to provide better services to our users. We collect information in the following ways:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Information you give us:</strong> Name, email address, company information, and any other information you provide when contacting us or using our services.</li>
                  <li><strong>Information we get from your use of our services:</strong> We collect information about the services you use and how you use them, including log information, device information, and location information.</li>
                  <li><strong>Cookies and similar technologies:</strong> We use various technologies to collect and store information when you visit our website.</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Database className="h-6 w-6 text-sky-600 mr-3" />
                How We Use Information
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process transactions and send related information</li>
                  <li>Send technical notices, updates, security alerts, and support messages</li>
                  <li>Respond to comments, questions, and customer service requests</li>
                  <li>Communicate with you about products, services, and events</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Lock className="h-6 w-6 text-sky-600 mr-3" />
                Information Sharing and Disclosure
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>With your consent</li>
                  <li>To comply with legal obligations</li>
                  <li>To protect and defend our rights and property</li>
                  <li>With service providers who assist us in operating our website and conducting our business</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Shield className="h-6 w-6 text-sky-600 mr-3" />
                Data Security
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and authentication measures</li>
                  <li>Employee training on data protection</li>
                </ul>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Calendar className="h-6 w-6 text-sky-600 mr-3" />
                Data Retention
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this privacy policy. We may also retain and use your information to comply with legal obligations, resolve disputes, and enforce our agreements.
                </p>
              </div>
            </div>

            <div className="card p-8 mb-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
                Your Rights
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-4">
                <p>
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Delete your personal information</li>
                  <li>Object to or restrict processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent</li>
                </ul>
              </div>
            </div>

            <div className="card p-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 flex items-center">
                <Mail className="h-6 w-6 text-sky-600 mr-3" />
                Contact Us
              </h2>
              <div className="text-slate-600 dark:text-slate-300">
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <p className="mt-4">
                  <strong>Email:</strong> operations@allyflowai.com<br />
                  <strong>Address:</strong> AllyFlow Privacy Team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicyPage;