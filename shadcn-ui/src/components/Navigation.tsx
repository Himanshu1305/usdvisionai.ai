import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Logo from '@/components/Logo';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Academy', path: '/academy/', staticHref: true },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Live Demo', path: '/demo', highlight: true },
    { name: 'Contact', path: '/contact' },
  ];

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
        ease: "easeOut"
      }
    })
  };

  const NavContent = () => (
    <>
      <Link to="/" className="flex items-center group">
        <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}>
          <Logo height={40} />
        </motion.div>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, index) => (
          <motion.div
            key={link.path}
            initial="hidden"
            animate="visible"
            custom={index}
            variants={shouldReduceMotion ? {} : linkVariants}
          >
            {link.staticHref ? (
              <a
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#c9a961] nav-link-underline ${
                  location.pathname.startsWith('/academy') ? 'text-[#c9a961]' : 'text-gray-100'
                }`}
              >
                {link.name}
              </a>
            ) : (
              <Link
                to={link.path}
                className={
                  link.highlight
                    ? `text-sm font-medium transition-colors text-[#c9a961] border border-[#c9a961]/60 rounded-full px-3 py-1 hover:bg-[#c9a961]/10 ${
                        location.pathname === link.path ? 'bg-[#c9a961]/10' : ''
                      }`
                    : `text-sm font-medium transition-colors hover:text-[#c9a961] nav-link-underline ${
                        location.pathname === link.path ? 'text-[#c9a961]' : 'text-gray-100'
                      }`
                }
              >
                {link.name}
              </Link>
            )}
          </motion.div>
        ))}
        <Link to="/contact">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button className="btn-premium">Get Started</Button>
          </motion.div>
        </Link>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-white hover:text-[#c9a961] transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </>
  );

  return (
    <>
      <motion.nav
        initial={shouldReduceMotion ? false : "hidden"}
        animate="visible"
        variants={shouldReduceMotion ? {} : navVariants}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <NavContent />
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            className="fixed top-[72px] left-0 right-0 z-40 md:hidden glass-nav border-t border-[#c9a961]/20 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-6 space-y-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {link.staticHref ? (
                    <a
                      href={link.path}
                      className={`block text-lg font-medium transition-colors hover:text-[#c9a961] ${
                        location.pathname.startsWith('/academy') ? 'text-[#c9a961]' : 'text-gray-100'
                      }`}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.path}
                      className={
                        link.highlight
                          ? `block text-lg font-medium transition-colors text-[#c9a961] border border-[#c9a961]/60 rounded-full px-4 py-2 text-center hover:bg-[#c9a961]/10 ${
                              location.pathname === link.path ? 'bg-[#c9a961]/10' : ''
                            }`
                          : `block text-lg font-medium transition-colors hover:text-[#c9a961] ${
                              location.pathname === link.path ? 'text-[#c9a961]' : 'text-gray-100'
                            }`
                      }
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
              <Link to="/contact" className="block pt-4">
                <Button className="btn-premium w-full">Get Started</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}