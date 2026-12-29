import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, YouTubeIcon } from '../icons/SocialIcons';
import { productService } from '../../services/productService';
import type { Product } from '../../types/product';

export default function Footer() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await productService.getPublishedProducts();
        if (data && Array.isArray(data)) {
          setProducts(data);
        }
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <footer className="relative border-t border-gray-200/80 hover:border-company-purple/40 bg-white/70 backdrop-blur-md transition-colors duration-500 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-grid-pattern bg-grid-size opacity-40 z-0" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-gray-100">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <img
                src="/brand/logivaultai-logo.png"
                alt="LogiVaultAI"
                className="h-[35px] w-auto object-contain transition-transform group-hover:scale-105"
              />
              <span className="font-display font-bold text-xl sm:text-2xl text-company-dark tracking-tight group-hover:text-company-purple transition-colors">
                LogiVaultAI
              </span>
            </Link>
            <p className="text-xs text-company-muted font-light leading-relaxed max-w-sm">
              Pioneering domain-adapted AI platforms and autonomous agent ecosystems. We engineer production-grade intelligence to transform complex workflows into unified, scalable software.
            </p>
            <div className="space-y-1.5 pt-2 text-xs text-gray-500">
              <a
                href="mailto:info.logivaultai@gmail.com"
                className="flex items-center gap-2 hover:text-company-purple transition-colors"
              >
                <Mail size={14} className="text-gray-400" />
                info.logivaultai@gmail.com
              </a>
              <a
                href="tel:+918220122805"
                className="flex items-center gap-2 hover:text-company-purple transition-colors"
              >
                <Phone size={14} className="text-gray-400" />
                +91 82201 22805
              </a>
            </div>
            <div className="flex items-center gap-2 pt-3">
              <a
                href="https://www.instagram.com/logivault.ai/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LogiVaultAI Instagram"
                className="w-8 h-8 rounded-lg bg-gray-50 hover:bg-company-purple/10 border border-gray-200 hover:border-company-purple/30 text-gray-600 hover:text-company-purple flex items-center justify-center transition-all"
              >
                <InstagramIcon size={15} />
              </a>
              <a
                href="https://www.youtube.com/@LogivaultAI"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LogiVaultAI YouTube Channel"
                className="w-8 h-8 rounded-lg bg-gray-50 hover:bg-company-purple/10 border border-gray-200 hover:border-company-purple/30 text-gray-600 hover:text-company-purple flex items-center justify-center transition-all"
              >
                <YouTubeIcon size={15} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-company-dark mb-4">Products</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              {loading ? (
                <li className="text-gray-400 text-[11px]">Loading products...</li>
              ) : products.length > 0 ? (
                products.slice(0, 3).map((product) => (
                  <li key={product.id || product.slug}>
                    <Link
                      to={`/products/${product.slug}`}
                      className="hover:text-company-purple transition-colors inline-flex items-center gap-1 group"
                    >
                      <span className="truncate max-w-[150px]">{product.name}</span>
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </Link>
                  </li>
                ))
              ) : (
                <li className="text-gray-400 text-[11px]">Platforms in deployment</li>
              )}
              <li className="pt-1">
                <Link
                  to="/products"
                  className="text-company-purple font-medium hover:underline inline-flex items-center gap-1"
                >
                  All Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-company-dark mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li>
                <Link to="/about" className="hover:text-company-purple transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/about#leadership" className="hover:text-company-purple transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/contact?type=careers" className="hover:text-company-purple transition-colors">
                  Join the Team
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-company-purple transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-company-dark mb-4">Legal</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li>
                <Link to="/privacy" className="hover:text-company-purple transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-company-purple transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-company-purple transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>© 2026 LogiVaultAI. All rights reserved.</div>
          <div className="text-[11px] text-gray-400">Autonomous Ecosystem Platform</div>
        </div>
      </div>

      {/* Giant SVG Watermark */}
      <div className="w-full px-[2px] select-none overflow-hidden pb-1 pt-2 border-t border-gray-100/60 group">
        <svg
          viewBox="0 0 1200 125"
          className="w-full h-auto text-gray-200/90 hover:text-company-purple/25 transition-colors duration-500"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <text
            x="50%"
            y="85%"
            textAnchor="middle"
            fontSize="120"
            fontWeight="900"
            letterSpacing="0.04em"
            fill="currentColor"
            fontFamily="'Instrument Serif', Georgia, serif"
          >
            LOGIVAULTAI
          </text>
        </svg>
      </div>
    </footer>
  );
}
