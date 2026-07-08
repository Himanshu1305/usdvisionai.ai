import { Link } from 'react-router-dom';
import { Sparkles, Mail, MapPin } from 'lucide-react';
import { CONTACT_EMAIL } from '@/config/site';

export default function Footer() {
  const services = [
    'AI Consulting & Strategy',
    'Intelligent AI Chatbots & Voice AI',
    'Lead Generation & Sales Automation',
    'Customer Support Automation',
    'Content Marketing Automation',
    'Workflow Automation',
    'Email Intelligence',
    'AI-Powered Website & Landing Page Creation',
    'AI Training & Enablement',
    'Smart Scheduling',
    'Social Media Automation',
    'Document Intelligence',
    'Data Transformation',
    'Custom AI Solutions',
  ];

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
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Case Studies', to: '/case-studies' },
                { label: 'Process', to: '/process' },
                { label: 'Blog', to: '/blog' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Careers', to: '/careers' },
                { label: 'Security', to: '/security' },
                { label: 'Contact', to: '/contact' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-[#c9a961] font-semibold mb-4 font-serif">Industries</h3>
            <ul className="space-y-2">
              {[
                { label: 'Banking & Finance', to: '/industries/banking' },
                { label: 'Healthcare', to: '/industries/healthcare' },
                { label: 'Manufacturing', to: '/industries/manufacturing' },
                { label: 'Retail', to: '/industries/retail' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services - Spanning 2 columns */}
          <div className="md:col-span-2">
            <h3 className="text-[#c9a961] font-semibold mb-4 font-serif">Our Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
              {services.map((service, index) => (
                <Link
                  key={index}
                  to="/services"
                  className="text-sm text-gray-100 hover:text-[#c9a961] transition-colors"
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Section - Full Width Below */}
        <div className="border-t border-[#c9a961]/20 mt-12 pt-8">
          <div className="flex flex-wrap gap-6 mb-8">
            <div className="flex items-start gap-2 text-sm text-gray-100">
              <Mail className="w-4 h-4 text-[#c9a961] mt-0.5 flex-shrink-0" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#c9a961] transition-colors">
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="flex items-start gap-2 text-sm text-gray-100">
              <MapPin className="w-4 h-4 text-[#c9a961] mt-0.5 flex-shrink-0" />
              <span>Hyderabad, Telangana, India</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-500">
              © 2025–2026 USD Vision AI LLP. All rights reserved. | Hyderabad, India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}