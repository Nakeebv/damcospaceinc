import { motion } from 'framer-motion';
import { companyInfo } from '../data/content';

export function Terms() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-xl text-blue-100">Last Updated: January 2025</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto prose prose-lg"
          >
            <div className="space-y-8 text-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
                <p>
                  By accessing or using our services, you agree to be bound by these Terms of Service.
                  If you do not agree to these terms, please do not use our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Services Description</h2>
                <p className="mb-4">
                  DAMCO SPACE INC provides software development services, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Custom SaaS application development</li>
                  <li>MVP (Minimum Viable Product) development</li>
                  <li>AI-based automation solutions</li>
                  <li>System integrations</li>
                  <li>Web and mobile application development</li>
                  <li>Software maintenance and support</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Payment Terms</h2>
                <p className="mb-4">All payments are processed through Stripe. By using our services, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate payment information</li>
                  <li>Pay all fees associated with your project</li>
                  <li>Authorize charges for services rendered</li>
                  <li>Pay applicable taxes as required by law</li>
                </ul>
                <p className="mt-4">
                  For refund information, please refer to our{' '}
                  <a href="/refund-policy" className="text-blue-600 hover:text-blue-700 underline">
                    Refund Policy
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Intellectual Property</h2>
                <p className="mb-4">
                  Upon full payment, clients own the custom code developed specifically for their
                  project. However, we retain rights to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Our methodologies, techniques, and processes</li>
                  <li>Third-party libraries and open-source components</li>
                  <li>Anonymized insights and learnings from projects</li>
                  <li>Pre-existing intellectual property and tools</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Project Scope and Changes</h2>
                <p className="mb-4">
                  Project scope is defined during the discovery phase. Changes to the agreed scope may
                  result in additional fees and timeline adjustments. All scope changes must be agreed
                  upon in writing by both parties.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Warranties and Disclaimers</h2>
                <p className="mb-4">
                  Services are provided "as is" without warranties of any kind. We do not guarantee:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Uninterrupted or error-free operation</li>
                  <li>Complete compatibility with all systems</li>
                  <li>Specific business outcomes or results</li>
                  <li>Third-party service availability</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
                <p>
                  Our total liability is limited to the amount paid for the specific service in question.
                  We are not liable for indirect, incidental, consequential, or punitive damages arising
                  from your use of our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Client Responsibilities</h2>
                <p className="mb-4">Clients are responsible for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Providing timely feedback and approvals</li>
                  <li>Supplying necessary materials and access</li>
                  <li>Ensuring accuracy of provided information</li>
                  <li>Maintaining confidentiality of access credentials</li>
                  <li>Compliance with applicable laws and regulations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Confidentiality</h2>
                <p>
                  Both parties agree to maintain confidentiality of proprietary information shared during
                  the course of the project. This obligation survives termination of the agreement.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Termination</h2>
                <p>
                  Either party may terminate the agreement with written notice. Upon termination, the
                  client is responsible for payment of all work completed up to the termination date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Governing Law</h2>
                <p>
                  These terms are governed by the laws of the State of Wyoming, USA. Any disputes shall
                  be resolved in the courts of Wyoming.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. Continued use of our services
                  after changes constitutes acceptance of the modified terms.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl mt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                <p className="mb-2">
                  <strong>{companyInfo.name}</strong>
                </p>
                <p className="mb-2">{companyInfo.address.full}</p>
                <p className="mb-2">
                  Email:{' '}
                  <a href={`mailto:${companyInfo.email}`} className="text-blue-600 hover:text-blue-700">
                    {companyInfo.email}
                  </a>
                </p>
                <p className="mb-1">Phone: {companyInfo.phone.us}</p>
                <p>Phone: {companyInfo.phone.ng}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
