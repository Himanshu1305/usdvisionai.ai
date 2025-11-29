import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold-500/20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-black" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold gradient-text font-serif">USD VISION AI</span>
                <span className="text-xs text-gold-400/70 tracking-wider">PREMIUM AI SOLUTIONS</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Transforming businesses through sophisticated AI automation and intelligent solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold-400 font-semibold mb-4 font-serif">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/process" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">
                  Process
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gold-400 font-semibold mb-4 font-serif">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-400">AI Automation</li>
              <li className="text-sm text-gray-400">Business Transformation</li>
              <li className="text-sm text-gray-400">AI Training</li>
              <li className="text-sm text-gray-400">Custom Solutions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold-400 font-semibold mb-4 font-serif">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-gold-400 mt-0.5" />
                <span>contact@usdvisionai.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-gold-400 mt-0.5" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5" />
                <span>Worldwide Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold-500/20 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © 2025 USD VISION AI. All rights reserved. | Premium AI Solutions Provider
          </p>
        </div>
      </div>
    </footer>
  );
}