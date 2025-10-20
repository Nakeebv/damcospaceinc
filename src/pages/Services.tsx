import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Rocket, Cloud, Brain, Network, Globe, Settings } from 'lucide-react';
import { services } from '../data/services';

const iconMap: Record<string, any> = {
  Rocket,
  Cloud,
  Brain,
  Network,
  Globe,
  Settings
};

export function Services() {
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
            <h1 className="text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-blue-100">
              Comprehensive software development solutions tailored to drive your business forward
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="scroll-mt-24"
                >
                  <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                    <div className="flex-1">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6">
                        {Icon && <Icon className="w-8 h-8 text-blue-600" />}
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                      <p className="text-lg text-gray-600 mb-6">{service.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <div className="text-sm text-blue-600 font-semibold mb-1">Timeline</div>
                          <div className="text-gray-900 font-medium">{service.timeline}</div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <div className="text-sm text-blue-600 font-semibold mb-1">Investment</div>
                          <div className="text-gray-900 font-medium">{service.price}</div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                        <ul className="space-y-2">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start space-x-3">
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        to="/contact"
                        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                      >
                        Get Started
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>

                    <div className="flex-1">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Technology Stack</h3>
                        <div className="flex flex-wrap gap-2">
                          {service.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-4 py-2 bg-white text-gray-700 rounded-lg text-sm font-medium shadow-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-8 p-6 bg-white rounded-xl">
                          <h4 className="font-semibold text-gray-900 mb-3">Suggested Add-Ons</h4>
                          <ul className="space-y-2 text-sm text-gray-600">
                            <li>• Integration with existing systems</li>
                            <li>• Custom webhooks and API endpoints</li>
                            <li>• Analytics and reporting dashboards</li>
                            <li>• Third-party service integrations</li>
                            <li>• Automated testing and CI/CD</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: 'How long does a typical project take?',
                  a: 'Project timelines vary based on complexity and scope. Simple integrations can take 2-4 weeks, while comprehensive SaaS applications typically require 8-16 weeks. We provide detailed timelines during the discovery phase.'
                },
                {
                  q: 'What is your development process?',
                  a: 'We follow an agile methodology with regular check-ins, iterative development, and continuous delivery. This ensures transparency, flexibility, and that the final product meets your exact needs.'
                },
                {
                  q: 'Do you provide ongoing support?',
                  a: 'Yes, we offer comprehensive post-launch support including bug fixes, performance optimization, feature enhancements, and technical consultation to ensure your success.'
                },
                {
                  q: 'Can you work with our existing systems?',
                  a: 'Absolutely. We specialize in system integration and can seamlessly connect with your existing infrastructure, databases, APIs, and third-party services.'
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Let's discuss your project and how we can help you achieve your goals
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
