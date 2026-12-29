import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { productService, getDirectImageUrl } from '../../services/productService';
import type { Product } from '../../types/product';

function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export default function ProductCatalogue() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const data = await productService.getPublishedProducts();
        if (data && Array.isArray(data)) {
          // Put the most recently updated product first so it starts centered
          const sorted = [...data].sort((a, b) => {
            const timeA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
            const timeB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
            if (timeB !== timeA) return timeB - timeA;
            return (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
          });
          setProducts(sorted);
        } else {
          setProducts([]);
        }
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category || 'AI Platform')))],
    [products]
  );

  const filteredProducts = useMemo(
    () =>
      selectedCategory === 'All'
        ? products
        : products.filter((p) => (p.category || 'AI Platform') === selectedCategory),
    [products, selectedCategory]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory, filteredProducts.length]);

  const count = filteredProducts.length;

  // Determine visible relative offsets based on product count
  const offsets = useMemo(() => {
    if (count === 0) return [];
    if (count === 1) return [0];
    if (count === 2) return [0, 1];
    if (count <= 4) return [-1, 0, 1];
    return [-2, -1, 0, 1, 2];
  }, [count]);

  const handleStep = (delta: number) => {
    if (count <= 1) return;
    setActiveIndex((prev) => wrapIndex(prev + delta, count));
  };

  return (
    <div className="pt-8 pb-20 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-4"
        >
          <Sparkles size={14} /> Product Ecosystem
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-display text-company-dark mb-4 tracking-tight"
        >
          Intelligent Software Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-company-muted font-light leading-relaxed"
        >
          Purpose-built AI platforms engineered to solve complex operational challenges with precision.
        </motion.p>
      </div>

      {/* Category Filters */}
      {categories.length > 2 && (
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all ${
                selectedCategory === cat
                  ? 'bg-company-purple text-white shadow-md shadow-company-purple/20'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-company-purple/30 hover:text-company-purple'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center gap-6 py-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-80 h-[430px] bg-gray-50 rounded-3xl border border-gray-100 animate-pulse" />
          ))}
        </div>
      ) : count > 0 ? (
        <div className="relative">
          {/* Infinite Center-Focused Carousel Stage */}
          <div className="relative h-[470px] sm:h-[490px] w-full flex items-center justify-center overflow-hidden">
            {offsets.map((offset) => {
              const itemIndex = wrapIndex(activeIndex + offset, count);
              const product = filteredProducts[itemIndex];
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const logoSrc = getDirectImageUrl(product.logoUrl || product.logo);

              const xShift =
                count === 2
                  ? offset === 0
                    ? 0
                    : 320
                  : offset * 330;

              const scale = isCenter ? 1.04 : absOffset === 1 ? 0.88 : 0.74;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.38;
              const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10;

              return (
                <motion.div
                  key={`${product.id || product.slug}-${offset}`}
                  initial={false}
                  animate={{
                    x: xShift,
                    scale,
                    opacity,
                    zIndex,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 26,
                  }}
                  onClick={() => {
                    if (isCenter) {
                      navigate(`/products/${product.slug}`);
                    } else {
                      setActiveIndex(itemIndex);
                    }
                  }}
                  className={`absolute w-[300px] sm:w-[325px] h-[430px] rounded-3xl p-6 flex flex-col justify-between text-center cursor-pointer select-none transition-shadow duration-300 ${
                    isCenter
                      ? 'bg-white border-2 border-company-purple/45 shadow-2xl shadow-company-purple/15'
                      : 'bg-white/90 border border-gray-200/80 shadow-md hover:border-company-purple/30'
                  }`}
                >
                  {/* Top-right Visit Icon -> Website URL (falls back to product detail if no websiteUrl) */}
                  {(() => {
                    const rawUrl = String(product.websiteUrl || '').trim();
                    const websiteHref = rawUrl
                      ? /^https?:\/\//i.test(rawUrl)
                        ? rawUrl
                        : `https://${rawUrl}`
                      : '';

                    return websiteHref ? (
                      <a
                        href={websiteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${product.name} website`}
                        onClick={(e) => e.stopPropagation()}
                        className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isCenter
                            ? 'bg-company-purple text-white shadow-md shadow-company-purple/25 hover:bg-company-indigo hover:scale-105'
                            : 'bg-company-purple/10 text-company-purple hover:bg-company-purple hover:text-white'
                        }`}
                      >
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        aria-label={`Open ${product.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/products/${product.slug}`);
                        }}
                        className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isCenter
                            ? 'bg-company-purple text-white shadow-md shadow-company-purple/25 hover:bg-company-indigo hover:scale-105'
                            : 'bg-company-purple/10 text-company-purple hover:bg-company-purple hover:text-white'
                        }`}
                      >
                        <ArrowUpRight size={15} />
                      </button>
                    );
                  })()}

                  {/* Centered Header */}
                  <div className="pt-2 px-6">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-company-purple mb-1.5">
                      {product.category || 'AI Platform'}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-company-dark tracking-tight truncate">
                      {product.name}
                    </h3>
                  </div>

                  {/* Centered Logo / Visual Showcase */}
                  <div className="my-4 h-40 w-full rounded-2xl bg-gray-50/90 border border-gray-100 flex items-center justify-center p-5 overflow-hidden group">
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt={`${product.name} Logo`}
                        loading="lazy"
                        decoding="async"
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const badge = e.currentTarget.parentElement?.querySelector('.fallback-badge') as HTMLElement | null;
                          if (badge) badge.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div
                      className="fallback-badge w-16 h-16 rounded-2xl bg-company-purple/10 text-company-purple flex items-center justify-center font-display text-3xl font-bold"
                      style={{ display: logoSrc ? 'none' : 'flex' }}
                    >
                      {product.name ? product.name.charAt(0).toUpperCase() : 'P'}
                    </div>
                  </div>

                  {/* Centered Description */}
                  <div className="px-2 pb-1">
                    {product.tagline && (
                      <p className="text-xs font-semibold text-company-purple/90 mb-1.5 truncate">
                        {product.tagline}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-company-muted font-light leading-relaxed line-clamp-3">
                      {product.shortDescription}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Infinite Carousel Controls */}
          {count > 1 && (
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous product"
                onClick={() => handleStep(-1)}
                className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-company-purple/40 text-company-dark hover:text-company-purple flex items-center justify-center shadow-sm transition-all"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {filteredProducts.map((p, idx) => (
                  <button
                    key={p.id || p.slug || idx}
                    type="button"
                    aria-label={`Select ${p.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-7 bg-company-purple'
                        : 'w-2 bg-gray-300 hover:bg-company-purple/40'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next product"
                onClick={() => handleStep(1)}
                className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-company-purple/40 text-company-dark hover:text-company-purple flex items-center justify-center shadow-sm transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-company-purple/5 text-company-purple flex items-center justify-center mx-auto mb-4 border border-company-purple/10">
            <Layers size={24} />
          </div>
          <h3 className="text-xl font-bold text-company-dark mb-2">Ecosystem Deployment</h3>
          <p className="text-xs text-gray-500 leading-relaxed font-light mb-6">
            LogivaultAI software products are currently in active staging and deployment. Once published via the CMS, they will appear here dynamically.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-company-purple text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-company-indigo transition-all shadow-sm"
          >
            Get Early Access Inquiries <ArrowRight size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}
