'use client';

import Link from 'next/link';
import { Shield, Info, Calculator, AlertTriangle, Scale, FileCheck, Lock } from 'lucide-react';

export default function TermsOfUse() {
  // Current date for last updated
  const lastUpdated = "June 15, 2023";

  const termsSummary = [
    {
      title: "Free Access",
      description: "All calculators are provided free of charge for personal and educational use",
      icon: <Calculator className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Accuracy",
      description: "While we aim for precision, please verify important calculations independently",
      icon: <AlertTriangle className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Privacy",
      description: "We respect your privacy and do not store any calculation data",
      icon: <Lock className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Fair Use",
      description: "Please use our service responsibly and in accordance with these terms",
      icon: <Scale className="w-6 h-6 text-blue-500" />
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-[calc(100px+4rem)] sm:pb-40">
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 px-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Terms of Use</h1>
            <p className="text-lg sm:text-xl opacity-90 max-w-3xl mx-auto">
              Please read these terms carefully before using our calculator tools.
            </p>
          </div>
        </div>
        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-[40px] sm:h-[60px]">
            <path fill="#F9FAFB" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="py-8 px-4 -mt-5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {termsSummary.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-5 border border-gray-100 hover:shadow-lg transition duration-300">
                <div className="flex items-start">
                  <div className="mr-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-md font-semibold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
                <div className="flex items-center">
                  <Shield className="w-6 h-6 text-blue-500 mr-2" />
                  <h2 className="text-xl font-bold text-gray-800">Legal Terms</h2>
                </div>
                <p className="text-sm text-gray-500">Last Updated: {lastUpdated}</p>
              </div>

              <div className="prose prose-blue max-w-none">
                <h2 className="text-xl text-blue-600 font-semibold">1. Acceptance of Terms</h2>
                <p>
                  By accessing or using the Calculator website and its services (the "Service"), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our Service.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">2. Description of Service</h2>
                <p>
                  Calculator provides various online calculation tools for mathematics, finance, health, and other purposes. These tools are provided "as is" and are intended for informational and educational purposes only.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">3. Use of the Service</h2>
                <p>
                  You agree to use the Service only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the Service. Prohibited behavior includes harassing or causing distress to other users, transmitting obscene or offensive content, or disrupting the normal flow of dialogue within the Service.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">4. Accuracy of Calculations</h2>
                <p>
                  While we strive to provide accurate calculations, we do not guarantee the accuracy, completeness, or reliability of any results. Users should verify all calculations and not rely solely on the Service for making important decisions. Our calculators implement standard mathematical formulas, but it remains the user's responsibility to ensure the accuracy of inputs and appropriateness of the calculation for their specific needs.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">5. Intellectual Property</h2>
                <p>
                  All content, including but not limited to code, images, text, and design, is the property of Calculator and is protected by copyright, trademarks, and other intellectual property rights. You may not copy, reproduce, republish, disassemble, decompile, reverse engineer, download, post, broadcast, transmit, or otherwise use such content without prior written permission.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">6. Privacy Policy</h2>
                <p>
                  Your use of the Service is also governed by our Privacy Policy, which can be found at <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>. Our calculators process information locally in your browser whenever possible, and we limit data collection to what is necessary for service functionality.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">7. Limitation of Liability</h2>
                <p>
                  To the fullest extent permitted by law, Calculator shall not be liable for any direct, indirect, incidental, special, consequential, or exemplary damages, including but not limited to damages for loss of profits, goodwill, use, data, or other intangible losses, resulting from your use or inability to use the Service.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">8. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. We will notify users of any significant changes by posting a notice on our website. Your continued use of the Service after such modifications constitutes your acceptance of the modified terms.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">9. Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
                </p>

                <h2 className="text-xl text-blue-600 font-semibold">10. Contact Information</h2>
                <p>
                  If you have any questions about these Terms, please contact us at <a href="mailto:legal@calculator.com" className="text-blue-600 hover:underline">legal@calculator.com</a>.
                </p>
              </div>

              <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-start">
                  <div className="mr-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Info className="w-5 h-5 text-blue-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Disclaimer for Calculation Results</h3>
                    <p className="text-gray-600 text-sm">
                      The calculators provided on this website are for informational and educational purposes only. They should not be considered financial, legal, or professional advice. Always consult with a qualified professional before making any significant financial, health, or legal decisions based on our calculators. Mathematical results are based on standard formulas, but may not account for all variables relevant to your specific situation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-600 mb-6">Have questions about our terms?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300">
                Contact Us
              </Link>
              <Link href="/Categories" className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-8 rounded-lg transition duration-300">
                Explore Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 