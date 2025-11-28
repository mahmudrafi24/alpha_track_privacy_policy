import React from 'react';
import { Shield, FileText, Lock, Scale, AlertCircle, RefreshCw } from 'lucide-react';

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "§1 Subject of the Contract",
      content: "Our app provides digital services for project and time tracking.",
      icon: FileText
    },
    {
      title: "§2 Prices & Payment Terms",
      content: "Paid features are charged at the specified prices; payments must be made on time.",
      icon: FileText
    },
    {
      title: "§3 Delivery & Service Conditions",
      content: "The app is provided to the best of our ability; technical issues cannot be fully excluded.",
      icon: AlertCircle
    },
    {
      title: "§4 Right of Withdrawal",
      content: "Users may withdraw from the contract within the legally prescribed periods.",
      icon: RefreshCw
    },
    {
      title: "§5 Limitation of Liability",
      content: "We are only liable for damages caused intentionally or through gross negligence.",
      icon: Shield
    },
    {
      title: "§6 Warranty & Complaint",
      content: "Defective services can be reported; we will correct them or provide replacements.",
      icon: AlertCircle
    },
    {
      title: "§7 Data Protection",
      content: "Only necessary personal data (e.g., location, project times) are collected. Users can view, correct, or delete their data.",
      icon: Lock
    },
    {
      title: "§8 Termination",
      content: "The contract can be terminated at any time in accordance with the agreed notice periods.",
      icon: RefreshCw
    },
    {
      title: "§9 Changes to the Terms",
      content: "We may modify the terms and will inform users of any updates.",
      icon: RefreshCw
    },
    {
      title: "§10 Jurisdiction & Applicable Law",
      content: "The law of the country in which the app operates applies; the company's registered office is the place of jurisdiction.",
      icon: Scale
    },
    {
      title: "§11 Confidentiality",
      content: "Confidential data is protected and not shared with third parties.",
      icon: Lock
    },
    {
      title: "§12 Severability",
      content: "If individual provisions are invalid, the remaining terms remain effective.",
      icon: Scale
    },
    {
      title: "§13 Final Provision",
      content: "These terms supplement the contract between the app and the users and replace all previous agreements.",
      icon: FileText
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl top-0 left-1/4 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl bottom-0 right-1/4 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl mb-6 shadow-2xl">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            Privacy & Policy
          </h1>
          <p className="text-xl text-purple-200">
            Terms and Conditions for Project and Time Tracking App
          </p>
        </div>

        {/* Grid Layout for Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                      {section.title}
                    </h2>
                    <p className="text-sm text-purple-100 leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-center">
          <div className="space-y-4">
            <p className="text-purple-200 text-lg">
              If you have any questions about these terms, please contact us.
            </p>
            <div className="flex items-center justify-center space-x-2 text-purple-300">
              <FileText className="w-5 h-5" />
              <p className="text-sm">
                Last updated: {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-8 text-center">
          <p className="text-purple-300 text-sm">
            © 2024 Alpha Track. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}