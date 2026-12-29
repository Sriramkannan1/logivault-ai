import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import CapabilitiesShowcase from './CapabilitiesShowcase';

export default function Hero() {
  return (
    <div className="flex flex-col">
      {/* Screen 1: Main Hero */}
      <section className="relative min-h-[calc(100vh-7rem)] flex flex-col items-center justify-center text-center pt-4 pb-20">
      {/* Announcement Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 px-4 py-1.5 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs sm:text-sm font-medium inline-flex items-center gap-2"
      >
        <Sparkles size={14} /> Building the next generation of intelligent software
      </motion.div>

      {/* Main Copy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-display text-company-dark mb-6 leading-[1.08] tracking-tight">
          Intelligent products. <br className="hidden md:block" />
          <span className="text-company-purple">One unified vision.</span>
        </h1>
        <p className="text-lg sm:text-2xl text-company-muted mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          LogivaultAI builds focused AI products that transform complex workflows into intelligent, useful software.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/products"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-company-purple text-white font-medium hover:bg-company-indigo transition-all shadow-[0_0_20px_rgba(109,40,217,0.3)] hover:shadow-[0_0_30px_rgba(109,40,217,0.5)] hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <span>Explore Products</span>
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/about"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-company-dark border border-gray-200 font-medium hover:border-company-purple/30 hover:bg-company-purple/5 transition-all hover:-translate-y-0.5 text-sm sm:text-base"
          >
            About LogivaultAI
          </Link>
        </div>
      </motion.div>
      </section>

      {/* Screen 2: Capabilities Showcase (visible after scroll) */}
      <CapabilitiesShowcase />
    </div>
  );
}
