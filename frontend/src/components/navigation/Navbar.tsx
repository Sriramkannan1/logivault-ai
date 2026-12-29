import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'pt-3' : 'pt-5'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <nav className={`glass-nav px-6 py-3.5 flex items-center justify-between transition-all duration-300 ${isScrolled ? 'bg-white/90 shadow-md' : 'bg-white/70'}`}>
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <img
              src="/brand/logivaultai-logo.png"
              alt="LogiVaultAI"
              className="h-[35px] w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="font-display font-bold text-xl text-company-dark tracking-tight group-hover:text-company-purple transition-colors">
              LogiVaultAI
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <Link to="/products" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">
              Products
            </Link>
            <Link to="/about" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">
              Company
            </Link>
            <Link to="/contact" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">
              Contact
            </Link>
            <Link
              to="/products"
              className="ml-3 px-5 py-2.5 rounded-full bg-company-purple text-white text-xs font-semibold tracking-wide hover:bg-company-indigo transition-all shadow-md shadow-company-purple/20 hover:-translate-y-0.5"
            >
              Explore Products
            </Link>
          </div>

          <button className="md:hidden text-company-dark p-1" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-2 px-6 md:hidden"
          >
            <div className="glass-panel p-6 flex flex-col gap-4 shadow-xl">
              <Link to="/products" className="text-base font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>
                Products
              </Link>
              <Link to="/about" className="text-base font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>
                Company
              </Link>
              <Link to="/contact" className="text-base font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </Link>
              <hr className="border-company-purple/10 my-1" />
              <Link
                to="/products"
                className="text-center px-5 py-3 rounded-full bg-company-purple text-white text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Explore Products
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
