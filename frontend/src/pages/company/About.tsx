import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Mail } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '../../components/icons/SocialIcons';
import { productService } from '../../services/productService';
import type { CompanyProfile } from '../../types/company';
import type { Product } from '../../types/product';

const LEADERSHIP = [
  {
    id: 'founder',
    type: 'FOUNDER',
    name: 'SRIRAM K',
    role: 'Founder, LogivaultAI',
    email: 'ksriram.btechaids@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sriram-kannan-btech-ai/',
    github: 'https://github.com/Sriramkannan1',
    image: '/team/founder.png',
    alt: 'Sriram K, Founder of LogivaultAI',
  },
  {
    id: 'cofounder',
    type: 'CO-FOUNDER',
    name: 'POTTRIVENDHAN C',
    role: 'Co-Founder, LogivaultAI',
    email: 'Pottrivendhan@gmail.com',
    linkedin: 'https://linkedin.com/in/pottrivendhan-chandran-48a853371',
    github: 'https://github.com/Pottrivendhan',
    image: '/team/cofounder.png',
    alt: 'Pottrivendhan C, Co-Founder of LogivaultAI',
  },
];

const DEFAULT_COMPANY: CompanyProfile = {
  id: '1',
  name: 'LogivaultAI',
  shortDescription:
    'Building focused intelligent products that transform complex workflows into useful, scalable software.',
  description:
    'LogivaultAI is a technology company dedicated to creating independent AI software products that solve high-friction domain challenges. We bridge foundational research and production-grade engineering to deliver intuitive, autonomous systems.',
  founder: {
    name: 'Sriram K',
    role: 'Founder, LogivaultAI',
  },
  vision:
    'To build a connected ecosystem of intelligent products that augment human productivity across critical domains.',
  mission:
    'Deliver high-precision AI applications that eliminate cognitive overhead and automate complex workflows.',
  philosophy:
    'Disciplined engineering, focused domain specificity, and seamless user experiences over superficial AI hype.',
  email: 'info.logivaultai@gmail.com',
  socialLinks: {
    instagram: 'https://www.instagram.com/logivault.ai/',
    youtube: 'https://www.youtube.com/@LogivaultAI',
  },
  updatedAt: new Date().toISOString(),
};

export default function About() {
  const company = DEFAULT_COMPANY;
  const [products, setProducts] = useState<Product[]>([]);
  const location = useLocation();

  useEffect(() => {
    (async () => {
      try {
        const prodData = await productService.getPublishedProducts().catch(() => []);
        if (prodData && Array.isArray(prodData)) setProducts(prodData);
      } catch {
        // Use defaults
      }
    })();
  }, []);

  useEffect(() => {
    if (location.hash === '#leadership') {
      const timer = setTimeout(() => {
        const el = document.getElementById('leadership');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <div className="animate-in fade-in duration-700 pb-24">
      {/* Hero */}
      <section className="text-center pt-8 pb-20 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <Sparkles size={13} /> Corporate Overview
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-display text-company-dark tracking-tight mb-6 leading-tight"
        >
          Intelligent products. <br className="hidden sm:inline" />
          <span className="text-company-purple">One unified vision.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg sm:text-2xl text-company-muted font-light max-w-2xl mx-auto leading-relaxed"
        >
          {company.shortDescription}
        </motion.p>
      </section>

      {/* Who We Are */}
      <section className="py-20 border-t border-gray-100 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-xs font-bold uppercase tracking-widest text-company-purple mb-4">Who We Are</div>
          <h2 className="text-2xl sm:text-4xl font-display text-company-dark mb-6 leading-snug">
            An ecosystem company dedicated to building specialized AI platforms.
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-light whitespace-pre-wrap">
            {company.description}
          </p>
        </div>
      </section>

      {/* Connected Software Solutions */}
      {products.length > 0 && (
        <section className="py-20 border-t border-gray-100 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-company-purple mb-2">Ecosystem</div>
                <h2 className="text-3xl font-display text-company-dark">Connected Software Solutions</h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-company-purple hover:text-company-indigo transition-colors"
              >
                View full catalogue <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.slice(0, 4).map((prod) => (
                <Link
                  key={prod.id || prod.slug}
                  to={`/products/${prod.slug}`}
                  className="group bg-gray-50/50 hover:bg-white border border-gray-200/80 hover:border-company-purple/30 rounded-2xl p-7 transition-all shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-company-purple uppercase tracking-wider">
                      {prod.category || 'AI Platform'}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-gray-400 group-hover:text-company-purple group-hover:translate-x-1 transition-all"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-company-dark mb-2 group-hover:text-company-purple transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-light line-clamp-2">
                    {prod.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Leadership */}
      <section id="leadership" className="py-24 border-t border-gray-100 bg-white relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center select-none overflow-hidden opacity-[0.035]">
          <span className="text-[12vw] font-display font-black tracking-widest text-company-dark uppercase whitespace-nowrap animate-pulse">
            BUILD • CREATE • SCALE
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-3">
              Leadership
            </div>
            <h2 className="text-3xl sm:text-5xl font-display text-company-dark tracking-tight">
              The Minds Behind LogivaultAI
            </h2>
            <p className="text-sm sm:text-base text-company-muted font-light mt-3">
              Pioneering intelligent software systems through rigorous engineering and unified vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {LEADERSHIP.map((leader, index) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative bg-white border border-gray-200/80 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-xl hover:border-company-purple/30 transition-all flex flex-col justify-between"
              >
                <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-gray-50 mb-8 border border-gray-100">
                  <img
                    src={leader.image}
                    alt={leader.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top filter grayscale contrast-[1.05] hover:grayscale-0 transition-all duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none" />
                </div>

                <div className="text-xs font-bold uppercase tracking-widest text-company-purple mb-2">
                  {leader.type}
                </div>
                <h3 className="text-3xl sm:text-4xl font-display font-bold text-company-dark tracking-tight mb-2">
                  {leader.name}
                </h3>
                <p className="text-sm font-medium text-gray-500 mb-6">{leader.role}</p>

                <div className="flex items-center gap-3 pt-6 border-t border-gray-100 mt-auto">
                  {leader.linkedin && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} LinkedIn Profile`}
                      className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-company-purple/10 border border-gray-200 text-gray-600 hover:text-company-purple flex items-center justify-center transition-all hover:scale-105"
                    >
                      <LinkedInIcon size={18} />
                    </a>
                  )}
                  {leader.github && (
                    <a
                      href={leader.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} GitHub Profile`}
                      className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-company-purple/10 border border-gray-200 text-gray-600 hover:text-company-purple flex items-center justify-center transition-all hover:scale-105"
                    >
                      <GitHubIcon size={18} />
                    </a>
                  )}
                  {leader.email && (
                    <a
                      href={`mailto:${leader.email}`}
                      aria-label={`Email ${leader.name}`}
                      className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-company-purple/10 border border-gray-200 text-gray-600 hover:text-company-purple flex items-center justify-center transition-all hover:scale-105"
                    >
                      <Mail size={18} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 w-full text-center bg-black text-white p-12 sm:p-16 rounded-3xl border border-white/15 shadow-2xl">
            <h3 className="text-3xl sm:text-4xl font-display text-white mb-4">Build with us.</h3>
            <p className="text-sm sm:text-base text-white/85 font-light max-w-2xl mx-auto mb-8 leading-relaxed">
              We are constantly seeking ambitious engineers, researchers, and builders who want to shape the next era of intelligent software.
            </p>
            <Link
              to="/contact?type=careers#contact-form"
              className="inline-flex items-center gap-2 bg-company-purple text-white px-8 py-3.5 rounded-full font-semibold hover:bg-company-indigo transition-all shadow-lg shadow-company-purple/30 hover:-translate-y-0.5 text-sm border border-white/15"
            >
              <span className="text-white">Join the Team</span>
              <ArrowRight size={16} className="text-white" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center border-t border-gray-100 bg-gradient-to-b from-transparent to-company-purple/[0.02]">
        <h2 className="text-3xl sm:text-4xl font-display text-company-dark tracking-tight mb-4">
          Let&apos;s build something intelligent.
        </h2>
        <p className="text-sm text-company-muted max-w-md mx-auto mb-8 font-light">
          Have an inquiry, partnership opportunity, or want to connect with LogivaultAI?
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-company-dark text-white px-8 py-3.5 rounded-full font-medium hover:bg-black transition-all shadow-lg hover:-translate-y-0.5 text-sm"
        >
          Contact LogivaultAI <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
