import { motion } from 'framer-motion';
import { companyInfo } from '../data/content';

export function Privacy() {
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
            <h1 className="text-5xl font-bold mb-6">Privacy Policy</h1>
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information Collection</h2>
                <p className="mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact details (name, email, phone number)</li>
                  <li>Company and project information</li>
                  <li>Payment information processed via Stripe</li>
                  <li>Communications and correspondence</li>
                  <li>Technical project details and requirements</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information Usage</h2>
                <p className="mb-4">We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide software development services</li>
                  <li>Process payments and maintain records</li>
                  <li>Communicate about projects and services</li>
                  <li>Provide customer support</li>
                  <li>Improve our services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Information Sharing</h2>
                <p className="mb-4">
                  We do not sell your personal information. We may share your information only in the
                  following circumstances:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>With your explicit consent</li>
                  <li>With service providers (e.g., Stripe for payment processing)</li>
                  <li>When required by law or legal process</li>
                  <li>In connection with business transfers or acquisitions</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h2>
                <p>
                  We implement appropriate security measures to protect your personal information.
                  However, no method of transmission over the internet or electronic storage is 100%
                  secure. While we strive to use commercially acceptable means to protect your personal
                  information, we cannot guarantee its absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Retention</h2>
                <p>
                  We retain information necessary for providing our services and meeting legal
                  obligations. Project data may be kept for up to 7 years for business and legal
                  purposes.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Rights</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal information</li>
                  <li>Request corrections to your information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt out of marketing communications</li>
                  <li>File a complaint with relevant authorities</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies and Tracking</h2>
                <p>
                  Our website uses cookies to improve user experience and analyze traffic. You can
                  control cookie settings through your browser preferences.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Refund Policy</h2>
                <p>
                  For information about refunds and cancellations, please see our{' '}
                  <a href="/refund-policy" className="text-blue-600 hover:text-blue-700 underline">
                    Refund Policy
                  </a>
                  .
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
