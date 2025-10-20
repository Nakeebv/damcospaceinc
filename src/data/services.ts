import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'mvp',
    title: 'Comprehensive MVP Package',
    description: 'Transform your business idea into a complete digital ecosystem with web application, website, iOS app, and Android app.',
    timeline: '5-6 months',
    price: '$27,000 - $35,000',
    techStack: ['React Native', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS/Vercel', 'TypeScript'],
    features: [
      'Web application',
      'Website',
      'iOS app',
      'Android app',
      'Complete digital ecosystem',
      'Production-ready deployment'
    ],
    icon: 'Rocket'
  },
  {
    id: 'saas',
    title: 'SaaS Development',
    description: 'Build robust, multi-tenant SaaS applications with subscription management, user authentication, and enterprise-grade security.',
    timeline: '8-16 weeks',
    price: 'Starting at $15,000',
    techStack: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Stripe', 'Auth0'],
    features: [
      'Multi-tenant architecture',
      'Payment integration',
      'User dashboards',
      'API development',
      'Subscription management',
      'Enterprise-grade security'
    ],
    icon: 'Cloud'
  },
  {
    id: 'ai',
    title: 'AI Automation',
    description: 'Leverage artificial intelligence to automate repetitive tasks with chatbot development, data analysis, and predictive analytics.',
    timeline: '4-10 weeks',
    price: 'Starting at $8,000',
    techStack: ['OpenAI', 'Python', 'TensorFlow', 'Langchain', 'Pinecone', 'Vercel AI SDK'],
    features: [
      'Process automation',
      'Chatbot integration',
      'Data analysis',
      'Predictive analytics',
      'Natural language processing',
      'Machine learning models'
    ],
    icon: 'Brain'
  },
  {
    id: 'integration',
    title: 'System Integration',
    description: 'Connect existing systems and integrate third-party services with API integration, data migration, and workflow automation.',
    timeline: '2-8 weeks',
    price: 'Starting at $3,000',
    techStack: ['REST APIs', 'GraphQL', 'Webhooks', 'Zapier', 'Make.com', 'Node.js'],
    features: [
      'API integrations',
      'Data migration',
      'Workflow automation',
      'Legacy system updates',
      'Third-party service connection',
      'Real-time sync'
    ],
    icon: 'Network'
  },
  {
    id: 'web',
    title: 'Web Applications',
    description: 'Create fast, responsive web applications with progressive web app capabilities, performance optimization, and SEO optimization.',
    timeline: '4-12 weeks',
    price: 'Starting at $6,000',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    features: [
      'Responsive design',
      'Progressive Web App',
      'Real-time features',
      'Performance optimization',
      'SEO optimization',
      'Modern UI/UX'
    ],
    icon: 'Globe'
  },
  {
    id: 'custom',
    title: 'Custom Solutions',
    description: 'Get exactly what your business needs with requirements analysis, custom architecture, ongoing support, and scalable solutions.',
    timeline: 'Variable',
    price: 'Custom quote',
    techStack: ['Custom Stack', 'Based on Requirements'],
    features: [
      'Requirements analysis',
      'Custom architecture',
      'Ongoing support',
      'Scalable solutions',
      'Technology consulting',
      'Dedicated development'
    ],
    icon: 'Settings'
  }
];
