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
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'pt-4' : 'pt-6'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <nav className={`glass-nav px-6 py-4 flex items-center justify-between transition-all duration-300 ${isScrolled ? 'bg-white/85 shadow-md' : 'bg-white/60'}`}>
          <Link to="/" className="flex items-center gap-3">
            <img src="/brand/logivaultai-logo.png" alt="LogivaultAI" className="h-8 object-contain" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/products" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">Products</Link>
            <Link to="/solutions" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">Solutions</Link>
            <Link to="/industries" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">Industries</Link>
            <Link to="/about" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">Company</Link>
            <Link to="/contact" className="text-sm font-medium text-company-text hover:text-company-purple transition-colors">Contact</Link>
            <Link to="/products" className="ml-4 px-5 py-2.5 rounded-full bg-company-purple/10 text-company-purple text-sm font-medium border border-company-purple/20 hover:bg-company-purple/20 transition-all">
              Explore Products
            </Link>
          </div>

          <button className="md:hidden text-company-dark" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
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
              <Link to="/products" className="text-lg font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
              <Link to="/solutions" className="text-lg font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>Solutions</Link>
              <Link to="/industries" className="text-lg font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>Industries</Link>
              <Link to="/about" className="text-lg font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>Company</Link>
              <Link to="/contact" className="text-lg font-medium text-company-text" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
              <hr className="border-company-purple/10 my-2" />
              <Link to="/products" className="text-center px-5 py-3 rounded-full bg-company-purple text-white text-base font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                Explore Products
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
