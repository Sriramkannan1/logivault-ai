import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box, ArrowRight, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';
import { productService, getDirectImageUrl } from '../services/productService';
import type { Product } from '../types/product';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      if (!slug) return;
      try {
        const data = await productService.getProductBySlug(slug);
        if (data) setProduct(data);
        else setError(true);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center pt-24 pb-24">
        <div className="w-8 h-8 border-2 border-company-purple border-t-transparent rounded-full animate-spin mb-4" />
        <div className="text-sm text-company-muted font-medium">Loading product intelligence...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center pt-24 pb-24 text-center max-w-lg mx-auto px-6">
        <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 mb-6 border border-gray-100">
          <Box size={24} />
        </div>
        <h1 className="text-2xl font-bold text-company-dark mb-3">Product Not Found</h1>
        <p className="text-gray-500 mb-8 leading-relaxed text-sm">
          The requested product may have moved, been unpublished, or is currently in development.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-company-purple text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-company-indigo transition-colors"
        >
          Explore All Products <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const logoUrl = getDirectImageUrl(product.logoUrl || product.logo);
  const heroUrl = product.hero ? getDirectImageUrl(product.hero.url || product.hero) : '';
  const normalizeExternalUrl = (raw?: string) => {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  };
  const websiteHref = normalizeExternalUrl(product.websiteUrl);
  const docsHref = normalizeExternalUrl(product.documentationUrl);
  const hasWebsite = Boolean(websiteHref);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-5xl mx-auto pb-24"
    >
      {/* Hero Header */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="text-center pt-6 pb-16 max-w-3xl mx-auto px-6"
      >
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-2xl bg-white border border-gray-200/80 shadow-md shadow-company-purple/5 flex items-center justify-center p-3.5 overflow-hidden">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={`${product.name} Logo`}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.parentElement?.querySelector('.fallback-detail-logo') as HTMLElement | null;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
            ) : null}
            <div
              className="fallback-detail-logo w-full h-full flex items-center justify-center font-display text-2xl text-company-purple font-bold"
              style={{ display: logoUrl ? 'none' : 'flex' }}
            >
              {product.name ? product.name.charAt(0).toUpperCase() : 'P'}
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles size={13} /> {product.category || 'AI Platform'}
        </div>

        <h1 className="text-4xl sm:text-6xl font-display text-company-dark tracking-tight mb-4 leading-tight">
          {product.name}
        </h1>
        {product.tagline && (
          <p className="text-lg sm:text-xl text-company-purple font-medium mb-5">{product.tagline}</p>
        )}
        <p className="text-base sm:text-lg text-company-muted mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          {product.shortDescription}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {hasWebsite && (
            <a
              href={websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-company-purple text-white px-8 py-3.5 rounded-full font-medium hover:bg-company-indigo transition-all shadow-lg shadow-company-purple/20 hover:shadow-company-purple/40 hover:-translate-y-0.5 text-sm"
            >
              Open {product.name} <ExternalLink size={16} />
            </a>
          )}
          {docsHref && (
            <a
              href={docsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-company-dark border border-gray-200 px-7 py-3.5 rounded-full font-medium hover:border-company-purple/30 hover:bg-gray-50 transition-colors text-sm"
            >
              Documentation
            </a>
          )}
        </div>

        {heroUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 rounded-2xl overflow-hidden border border-gray-200 shadow-xl relative"
          >
            <img
              src={heroUrl}
              alt={`${product.name} Visual`}
              className="w-full object-cover max-h-[460px]"
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        )}
      </motion.section>

      {/* Overview */}
      {product.longDescription && (
        <section className="py-16 border-t border-gray-100 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-company-dark mb-4">Overview</h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed whitespace-pre-wrap font-light">
              {product.longDescription}
            </p>
          </div>
        </section>
      )}

      {/* Problem */}
      {product.problemStatement && (
        <section className="py-16 border-t border-gray-100 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-company-dark mb-4">The Problem</h2>
            <div className="text-base sm:text-lg text-gray-700 leading-relaxed whitespace-pre-wrap font-light">
              {product.problemStatement}
            </div>
          </div>
        </section>
      )}

      {/* Capabilities */}
      {product.capabilities && product.capabilities.length > 0 && (
        <section className="py-16 border-t border-gray-100 px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-company-dark mb-2">Core Capabilities</h2>
            <p className="text-sm text-company-muted">The foundational engines powering {product.name}.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {product.capabilities.map((cap, idx) => (
              <motion.div
                key={cap.id || idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: idx * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="bg-white p-7 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:shadow-company-purple/5 hover:border-company-purple/30 transition-all"
              >
                <div className="text-company-purple/40 font-display text-xl mb-3">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="text-base font-bold text-company-dark mb-2">{cap.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{cap.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* How It Works */}
      {product.howItWorks && (
        <section className="py-16 border-t border-gray-100 px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-company-dark mb-2">How It Works</h2>
            <p className="text-sm text-company-muted">The underlying operational workflow.</p>
          </div>
          <div className="max-w-3xl mx-auto bg-gray-50 p-8 rounded-2xl border border-gray-200/80">
            <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap font-medium">
              {product.howItWorks}
            </div>
          </div>
        </section>
      )}

      {/* Platform Features */}
      {product.features && product.features.length > 0 && (
        <section className="py-16 border-t border-gray-100 px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-company-dark mb-2">Platform Features</h2>
            <p className="text-sm text-company-muted">Intelligent tooling built for precision execution.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {product.features.map((feat, idx) => (
              <div
                key={feat.id || idx}
                className="p-5 rounded-xl border border-gray-100 bg-white flex items-start gap-4 hover:border-company-purple/20 transition-colors"
              >
                <div className="text-company-purple pt-0.5 shrink-0">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-company-dark mb-1">{feat.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Use Cases */}
      {product.useCases && product.useCases.length > 0 && (
        <section className="py-16 border-t border-gray-100 px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-company-dark mb-2">Use Cases</h2>
            <p className="text-sm text-company-muted">How {product.name} creates value in practice.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {product.useCases.map((uc, idx) => (
              <div key={uc.id || idx} className="bg-gray-50/50 p-6 rounded-2xl border border-gray-200/70">
                <h3 className="text-sm font-bold text-company-dark mb-2">{uc.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{uc.description}</p>
                {(uc.audience || uc.outcome) && (
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200/80 text-xs">
                    {uc.audience && (
                      <div>
                        <span className="font-semibold text-gray-400 block text-[10px] uppercase">Target Audience</span>
                        <span className="text-company-purple font-medium">{uc.audience}</span>
                      </div>
                    )}
                    {uc.outcome && (
                      <div>
                        <span className="font-semibold text-gray-400 block text-[10px] uppercase">Expected Outcome</span>
                        <span className="text-green-700 font-medium">{uc.outcome}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="py-20 text-center border-t border-gray-100 mt-12 bg-gradient-to-b from-transparent to-company-purple/[0.02] rounded-3xl">
        <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">
          Ready to experience {product.name}?
        </h2>
        {hasWebsite ? (
          <a
            href={websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-company-purple text-white px-8 py-3.5 rounded-full font-semibold hover:bg-company-indigo transition-all shadow-lg shadow-company-purple/20 hover:-translate-y-0.5 text-sm"
          >
            Launch {product.name} <ArrowRight size={16} />
          </a>
        ) : (
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-500 px-6 py-2.5 rounded-full text-xs font-medium">
            Product Platform in Active Deployment
          </div>
        )}
      </section>
    </motion.div>
  );
}
