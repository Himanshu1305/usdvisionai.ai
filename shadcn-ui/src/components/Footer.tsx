import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#c9a961]/20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-black" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold gradient-text font-serif">USD VISION AI</span>
                <span className="text-xs text-[#c9a961]/70 tracking-wider">PREMIUM AI SOLUTIONS</span>
              </div>
            </div>
            <p className="text-sm text-gray-100 leading-relaxed">
              Transforming businesses through sophisticated AI automation and intelligent solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#c9a961] font-semibold mb-4 font-serif">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#c9a961] font-semibold mb-4 font-serif">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  Business Transformation
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  AI Training & Enablement
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                  Custom AI Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#c9a961] font-semibold mb-4 font-serif">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-100">
                <Mail className="w-4 h-4 text-[#c9a961] mt-0.5" />
                <span>contact@usdvisionai.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-100">
                <Phone className="w-4 h-4 text-[#c9a961] mt-0.5" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-100">
                <MapPin className="w-4 h-4 text-[#c9a961] mt-0.5" />
                <span>Worldwide Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#c9a961]/20 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © 2025 USD VISION AI. All rights reserved. | Premium AI Solutions Provider
          </p>
        </div>
      </div>
    </footer>
  );
}