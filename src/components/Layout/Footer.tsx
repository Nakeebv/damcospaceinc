import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Rocket } from 'lucide-react';
import { companyInfo } from '../../data/content';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Rocket className="w-8 h-8 text-blue-500" />
              <span className="text-xl font-bold text-white">{companyInfo.name}</span>
            </div>
            <p className="text-sm mb-4">{companyInfo.tagline}</p>
            <div className="flex space-x-4">
              <a
                href={companyInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={companyInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={companyInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services#saas" className="hover:text-blue-500 transition-colors">
                  SaaS Development
                </Link>
              </li>
              <li>
                <Link to="/services#mvp" className="hover:text-blue-500 transition-colors">
                  MVP Development
                </Link>
              </li>
              <li>
                <Link to="/services#ai" className="hover:text-blue-500 transition-colors">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link to="/services#integration" className="hover:text-blue-500 transition-colors">
                  System Integration
                </Link>
              </li>
              <li>
                <Link to="/services#web" className="hover:text-blue-500 transition-colors">
                  Web Applications
                </Link>
              </li>
              <li>
                <Link to="/services#custom" className="hover:text-blue-500 transition-colors">
                  Custom Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-blue-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-blue-500 transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-blue-500 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-blue-500 transition-colors">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <div>{companyInfo.phone.us}</div>
                  <div>{companyInfo.phone.ng}</div>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>{companyInfo.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm">
            <p>© {currentYear} {companyInfo.name}. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link to="/privacy" className="hover:text-blue-500 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-blue-500 transition-colors">
                Terms of Service
              </Link>
              <Link to="/refund-policy" className="hover:text-blue-500 transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
          <p className="text-center mt-4 text-xs text-gray-500">
            Refunds processed on a case-by-case basis — contact {companyInfo.email} for requests.
          </p>
        </div>
      </div>
    </footer>
  );
}
