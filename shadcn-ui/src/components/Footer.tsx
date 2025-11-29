import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">UV</span>
              </div>
              <span className="text-xl font-bold">USD VISION AI</span>
            </div>
            <p className="text-gray-600">
              AI automation solutions for modern businesses
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/services" className="block text-gray-600 hover:text-gray-900">
                Services
              </Link>
              <Link to="/about" className="block text-gray-600 hover:text-gray-900">
                About
              </Link>
              <Link to="/contact" className="block text-gray-600 hover:text-gray-900">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Get In Touch</h3>
            <div className="space-y-2 text-gray-600">
              <p>info@usdvisionai.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-600">
          <p>© 2024 USD VISION AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}