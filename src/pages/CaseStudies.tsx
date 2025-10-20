import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, Users, Zap } from 'lucide-react';

const caseStudies = [
  {
    id: '1',
    title: 'E-Commerce Platform Transformation',
    client: 'RetailCo Inc.',
    industry: 'E-Commerce',
    challenge:
      'Legacy e-commerce system unable to handle growing customer base and modern payment requirements.',
    solution:
      'Built a modern, scalable SaaS platform with microservices architecture, integrated payment processing, and real-time inventory management.',
    result:
      '300% increase in transaction capacity, 45% reduction in cart abandonment, and 99.9% uptime.',
    metrics: [
      { label: 'Performance Improvement', value: '300%' },
      { label: 'Cart Abandonment Reduced', value: '45%' },
      { label: 'System Uptime', value: '99.9%' }
    ],
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '2',
    title: 'AI-Powered Customer Support Automation',
    client: 'TechSupport Solutions',
    industry: 'SaaS',
    challenge:
      'High volume of repetitive customer inquiries overwhelming support team and increasing response times.',
    solution:
      'Developed an AI chatbot using OpenAI and custom training data, integrated with existing CRM and knowledge base systems.',
    result:
      '70% reduction in support tickets, 5-minute average response time, and 90% customer satisfaction rate.',
    metrics: [
      { label: 'Ticket Reduction', value: '70%' },
      { label: 'Response Time', value: '5 min' },
      { label: 'Satisfaction Rate', value: '90%' }
    ],
    technologies: ['OpenAI', 'Python', 'Langchain', 'React', 'Node.js'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    title: 'Healthcare Data Integration System',
    client: 'MediHealth Network',
    industry: 'Healthcare',
    challenge:
      'Multiple disparate systems preventing seamless patient data access and care coordination across facilities.',
    solution:
      'Created a comprehensive integration platform with HIPAA-compliant data handling, real-time sync, and unified API layer.',
    result:
      'Unified data access across 15 facilities, 60% faster patient processing, and improved care coordination.',
    metrics: [
      { label: 'Facilities Connected', value: '15' },
      { label: 'Processing Speed', value: '+60%' },
      { label: 'Data Accuracy', value: '99.8%' }
    ],
    technologies: ['GraphQL', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '4',
    title: 'Fintech MVP Launch',
    client: 'PayFlow Startup',
    industry: 'Fintech',
    challenge:
      'Startup needed to validate market fit quickly with a secure, compliant payment processing MVP.',
    solution:
      'Delivered a complete MVP with web and mobile apps, payment processing, KYC verification, and regulatory compliance in 4 months.',
    result:
      'Successfully raised Series A funding, onboarded 5,000 users in first quarter, processing $2M in transactions.',
    metrics: [
      { label: 'Time to Market', value: '4 months' },
      { label: 'Users (Q1)', value: '5,000+' },
      { label: 'Transactions', value: '$2M+' }
    ],
    technologies: ['React Native', 'Next.js', 'Stripe', 'PostgreSQL', 'AWS'],
    image: 'https://images.pexels.com/photos/6120214/pexels-photo-6120214.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5',
    title: 'Enterprise Workflow Automation',
    client: 'GlobalCorp Industries',
    industry: 'Manufacturing',
    challenge:
      'Manual approval processes and disconnected systems causing delays and inefficiencies in operations.',
    solution:
      'Built custom workflow automation platform with role-based access, approval chains, and integration with existing ERP and CRM systems.',
    result:
      '85% reduction in approval time, 50% fewer errors, and $500K annual savings in operational costs.',
    metrics: [
      { label: 'Time Savings', value: '85%' },
      { label: 'Error Reduction', value: '50%' },
      { label: 'Annual Savings', value: '$500K' }
    ],
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Zapier', 'REST APIs'],
    image: 'https://images.pexels.com/photos/1181622/pexels-photo-1181622.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '6',
    title: 'Educational Platform Development',
    client: 'LearnTech Academy',
    industry: 'Education',
    challenge:
      'Need for engaging, interactive online learning platform to support remote education and student engagement.',
    solution:
      'Developed comprehensive learning management system with video streaming, interactive exercises, progress tracking, and social features.',
    result:
      '10,000+ students enrolled, 95% course completion rate, and expanded to 5 new markets.',
    metrics: [
      { label: 'Students Enrolled', value: '10,000+' },
      { label: 'Completion Rate', value: '95%' },
      { label: 'Market Expansion', value: '5 markets' }
    ],
    technologies: ['React', 'Next.js', 'PostgreSQL', 'AWS', 'WebRTC'],
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export function CaseStudies() {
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
            <h1 className="text-5xl font-bold mb-6">Case Studies</h1>
            <p className="text-xl text-blue-100">
              Real results from real projects. See how we've helped businesses transform through
              technology.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                <div
                  className={`grid grid-cols-1 ${
                    index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'
                  } gap-0`}
                >
                  <div className={index % 2 === 0 ? 'order-1' : 'order-1 lg:order-2'}>
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover min-h-[300px]"
                    />
                  </div>

                  <div className={`p-8 lg:p-12 ${index % 2 === 0 ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
                      {study.industry}
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{study.title}</h2>
                    <p className="text-lg text-gray-600 mb-6">{study.client}</p>

                    <div className="space-y-6 mb-8">
                      <div>
                        <div className="flex items-start space-x-3 mb-2">
                          <Zap className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                          <div>
                            <h3 className="font-semibold text-gray-900">Challenge</h3>
                            <p className="text-gray-600">{study.challenge}</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-start space-x-3 mb-2">
                          <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                          <div>
                            <h3 className="font-semibold text-gray-900">Solution</h3>
                            <p className="text-gray-600">{study.solution}</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-start space-x-3 mb-2">
                          <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                          <div>
                            <h3 className="font-semibold text-gray-900">Result</h3>
                            <p className="text-gray-600">{study.result}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                      {study.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-1">
                            {metric.value}
                          </div>
                          <div className="text-xs text-gray-600">{metric.label}</div>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {study.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
            <Users className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">Ready to Write Your Success Story?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Let's discuss how we can help you achieve similar results for your business.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
