import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center">
      {/* Announcement Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 px-4 py-1.5 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-sm font-medium"
      >
        Building the next generation of intelligent software.
      </motion.div>

      {/* Main Copy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-4xl"
      >
        <h1 className="text-6xl md:text-8xl font-display text-company-dark mb-6 leading-tight">
          Intelligent products. <br className="hidden md:block" />
          <span className="text-company-purple">One unified vision.</span>
        </h1>
        <p className="text-xl md:text-2xl text-company-muted mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          LogivaultAI builds focused AI products that transform complex workflows into intelligent, useful software.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/products" className="w-full sm:w-auto px-8 py-4 rounded-full bg-company-purple text-white font-medium hover:bg-company-indigo transition-all shadow-[0_0_20px_rgba(109,40,217,0.3)] hover:shadow-[0_0_30px_rgba(109,40,217,0.5)] hover:-translate-y-0.5">
            Explore Products →
          </Link>
          <Link to="/about" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-company-dark border border-company-purple/20 font-medium hover:bg-company-purple/5 transition-all hover:-translate-y-0.5">
            About LogivaultAI
          </Link>
        </div>
      </motion.div>

      {/* Ecosystem Visual */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-24 relative w-full max-w-5xl h-64 border-t border-company-purple/10"
      >
        {/* Center Node */}
        <div className="absolute left-1/2 -top-6 -translate-x-1/2 px-6 py-3 bg-white border border-company-purple/20 shadow-lg rounded-full font-display text-xl tracking-wider text-company-dark z-10">
          LOGIVAULTAI
        </div>

        {/* Connecting Lines & Pulses */}
        <svg className="absolute top-0 left-0 w-full h-full" overflow="visible">
          <path d="M 50% 0 Q 25% 60, 20% 120" fill="none" stroke="rgba(109,40,217,0.15)" strokeWidth="2" />
          <path d="M 50% 0 Q 50% 60, 50% 120" fill="none" stroke="rgba(109,40,217,0.15)" strokeWidth="2" />
          <path d="M 50% 0 Q 75% 60, 80% 120" fill="none" stroke="rgba(109,40,217,0.15)" strokeWidth="2" />
          
          <motion.circle r="3" fill="#8B5CF6" 
            animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ offsetPath: "path('M 50% 0 Q 25% 60, 20% 120')" }} />
            
          <motion.circle r="3" fill="#8B5CF6" 
            animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 3, delay: 1, repeat: Infinity, ease: "linear" }}
            style={{ offsetPath: "path('M 50% 0 Q 50% 60, 50% 120')" }} />
            
          <motion.circle r="3" fill="#8B5CF6" 
            animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 3, delay: 2, repeat: Infinity, ease: "linear" }}
            style={{ offsetPath: "path('M 50% 0 Q 75% 60, 80% 120')" }} />
        </svg>

        {/* Product Nodes */}
        <div className="absolute top-[120px] left-0 w-full flex justify-between px-[10%]">
          <motion.div 
            whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(109,40,217,0.15)" }}
            className="glass-panel px-6 py-4 flex flex-col items-center"
          >
            <span className="font-semibold text-company-dark">Build-ReX</span>
            <span className="text-xs text-company-purple mt-1">Career AI</span>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(109,40,217,0.15)" }}
            className="glass-panel px-6 py-4 flex flex-col items-center"
          >
            <span className="font-semibold text-company-dark">ForgeOS</span>
            <span className="text-xs text-company-purple mt-1">Enterprise AI</span>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(109,40,217,0.15)" }}
            className="glass-panel px-6 py-4 flex flex-col items-center opacity-70"
          >
            <span className="font-semibold text-company-dark">Future AI</span>
            <span className="text-xs text-company-purple mt-1">Coming Soon</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
