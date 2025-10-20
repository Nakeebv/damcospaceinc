import { motion } from 'framer-motion';
import { companyInfo } from '../data/content';

export function RefundPolicy() {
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
            <h1 className="text-5xl font-bold mb-6">Refund Policy</h1>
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Scope and Overview</h2>
                <p>
                  At DAMCO SPACE INC, we are committed to delivering high-quality software development
                  services and ensuring client satisfaction. This Refund Policy outlines the circumstances
                  under which refunds may be issued and the process for requesting them.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Eligibility for Refunds</h2>
                <p className="mb-4">Refunds are processed on a case-by-case basis and may be considered in the following situations:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Service Not Delivered:</strong> If we fail to deliver agreed-upon services
                    within the contracted timeframe without valid reasons
                  </li>
                  <li>
                    <strong>Significant Quality Issues:</strong> If the delivered work has substantial
                    defects that cannot be resolved through reasonable remediation efforts
                  </li>
                  <li>
                    <strong>Breach of Contract:</strong> If we materially breach the terms of our service
                    agreement
                  </li>
                  <li>
                    <strong>Early Termination:</strong> For unused portions of prepaid services when a
                    project is terminated early by mutual agreement
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Types of Services and Refund Terms</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  Custom Development Projects
                </h3>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Refunds calculated based on work completed vs. total project scope</li>
                  <li>Initial discovery and planning fees are generally non-refundable</li>
                  <li>Milestone-based payments: unused milestone payments may be eligible for refund</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Digital Products</h3>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Refund requests must be made within 14 days of purchase</li>
                  <li>Must demonstrate that the product is fundamentally not as described</li>
                  <li>No refunds after customization or integration has begun</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  Subscription Services
                </h3>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Monthly subscriptions: No refund for current billing period; cancel anytime</li>
                  <li>Annual subscriptions: Prorated refund for unused months after a 30-day period</li>
                  <li>No refunds for partial months</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  Consultation and Hourly Services
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Billed based on actual time spent</li>
                  <li>Unused prepaid hours may be refunded within 90 days of purchase</li>
                  <li>All refund requests subject to review and approval</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. How to Request a Refund</h2>
                <p className="mb-4">To request a refund, please follow these steps:</p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>
                    Contact us at{' '}
                    <a href={`mailto:${companyInfo.email}`} className="text-blue-600 hover:text-blue-700">
                      {companyInfo.email}
                    </a>
                  </li>
                  <li>Include your project details, invoice number, and reason for the refund request</li>
                  <li>Provide any supporting documentation or evidence</li>
                  <li>Allow 5-7 business days for our team to review your request</li>
                  <li>We will respond with our decision and next steps</li>
                </ol>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Refund Processing</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Approved refunds are processed within 10-14 business days</li>
                  <li>Refunds are issued to the original payment method</li>
                  <li>Processing time may vary depending on your financial institution</li>
                  <li>You will receive an email confirmation once the refund is processed</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Non-Refundable Items</h2>
                <p className="mb-4">The following are generally not eligible for refunds:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Completed and delivered work that meets the agreed specifications</li>
                  <li>Third-party costs (licenses, hosting, domain registrations, etc.)</li>
                  <li>Work completed after client approval of deliverables</li>
                  <li>Services where the client has failed to provide necessary materials or feedback</li>
                  <li>Consultation fees and initial discovery/planning phases</li>
                  <li>Expedited service fees</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Exceptions and Special Circumstances</h2>
                <p>
                  We understand that exceptional circumstances may arise. If you believe your situation
                  warrants special consideration, please contact us directly. We review all requests
                  individually and may make exceptions to this policy at our discretion.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Dispute Resolution</h2>
                <p>
                  If you are not satisfied with our refund decision, you may request a review by our
                  management team. We are committed to finding fair and reasonable solutions to all
                  client concerns.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to This Policy</h2>
                <p>
                  We reserve the right to modify this Refund Policy at any time. Changes will be posted
                  on this page with an updated revision date. Your continued use of our services after
                  changes constitutes acceptance of the modified policy.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl mt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us About Refunds</h2>
                <p className="mb-4">
                  If you have questions about our Refund Policy or need to request a refund, please
                  contact us:
                </p>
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
                <p className="mt-4 text-sm italic">
                  Refunds processed on a case-by-case basis — contact {companyInfo.email} for requests.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
