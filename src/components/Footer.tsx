import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Rapid Tech Solutions</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Expert software consulting services specializing in embedded systems, IoT solutions, 
              and high-reliability firmware development. From concept to deployment, we deliver 
              robust software solutions that power your business.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">
                <strong className="text-white">Founder:</strong> Richard Terkovic
              </p>
              <p className="text-sm text-gray-400">
                Embedded Systems & Software Development Consultant
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Embedded Systems Development</li>
              <li>IoT Solution Architecture</li>
              <li>High-Reliability Firmware</li>
              <li>System Integration</li>
              <li>Technical Consulting</li>
              <li>24/7 Production Support</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div className="text-sm">
                  <p>71-75 Shelton Street</p>
                  <p>Covent Garden, London</p>
                  <p>WC2H 9JQ</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+447736238107" className="text-sm hover:text-white transition-colors">
                  +44 7736 238107
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:r.terkovic@gmail.com" className="text-sm hover:text-white transition-colors">
                  r.terkovic@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">Mon-Fri: 9:00-18:00</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Rapid Tech Solutions. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Professional Software Consulting</span>
              <span>•</span>
              <span>Embedded Systems Expertise</span>
              <span>•</span>
              <span>24/7 Support Available</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;