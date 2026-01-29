import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Process', path: '/process' },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center shadow-lg shadow-[#c9a961]/30 group-hover:scale-110 group-hover:shadow-[#c9a961]/50 transition-all duration-300">
              <Sparkles className="w-6 h-6 text-[#0A1628]" />
            </div>
            <span className="text-xl font-bold text-white font-serif">USD VISION AI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-all duration-300 relative ${
                  isActive(item.path)
                    ? 'text-[#c9a961]'
                    : 'text-gray-300 hover:text-[#c9a961]'
                }`}
              >
                {item.name}
                {isActive(item.path) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#c9a961] to-[#9d7e3a] rounded-full"></span>
                )}
              </Link>
            ))}
            <Link to="/contact">
              <Button className="btn-premium glow-on-hover">Get Started</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-lg glass-button"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 frosted-glass rounded-2xl p-6 animate-in slide-in-from-top duration-300">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block text-sm font-medium transition-colors py-2 px-4 rounded-lg ${
                  isActive(item.path)
                    ? 'text-[#c9a961] bg-[#c9a961]/10'
                    : 'text-gray-300 hover:text-[#c9a961] hover:bg-white/5'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              <Button className="btn-premium w-full glow-on-hover">Get Started</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}