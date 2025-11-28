import React from 'react';

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "§1 Subject of the Contract",
      content: "Our app provides digital services for project and time tracking."
    },
    {
      title: "§2 Prices & Payment Terms",
      content: "Paid features are charged at the specified prices; payments must be made on time."
    },
    {
      title: "§3 Delivery & Service Conditions",
      content: "The app is provided to the best of our ability; technical issues cannot be fully excluded."
    },
    {
      title: "§4 Right of Withdrawal",
      content: "Users may withdraw from the contract within the legally prescribed periods."
    },
    {
      title: "§5 Limitation of Liability",
      content: "We are only liable for damages caused intentionally or through gross negligence."
    },
    {
      title: "§6 Warranty & Complaint",
      content: "Defective services can be reported; we will correct them or provide replacements."
    },
    {
      title: "§7 Data Protection",
      content: "Only necessary personal data (e.g., location, project times) are collected. Users can view, correct, or delete their data."
    },
    {
      title: "§8 Termination",
      content: "The contract can be terminated at any time in accordance with the agreed notice periods."
    },
    {
      title: "§9 Changes to the Terms",
      content: "We may modify the terms and will inform users of any updates."
    },
    {
      title: "§10 Jurisdiction & Applicable Law",
      content: "The law of the country in which the app operates applies; the company's registered office is the place of jurisdiction."
    },
    {
      title: "§11 Confidentiality",
      content: "Confidential data is protected and not shared with third parties."
    },
    {
      title: "§12 Severability",
      content: "If individual provisions are invalid, the remaining terms remain effective."
    },
    {
      title: "§13 Final Provision",
      content: "These terms supplement the contract between the app and the users and replace all previous agreements."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Privacy & Policy
          </h1>
          <p className="text-lg text-gray-600">
            Terms and Conditions for Project and Time Tracking App
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10">
          <div className="space-y-6">
            {sections.map((section, index) => (
              <div 
                key={index}
                className="border-b border-gray-200 last:border-b-0 pb-6 last:pb-0"
              >
                <h2 className="text-xl sm:text-2xl font-semibold text-indigo-600 mb-3">
                  {section.title}
                </h2>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            If you have any questions about these terms, please contact us.
          </p>
        </div>
      </div>
    </div>
  );
}