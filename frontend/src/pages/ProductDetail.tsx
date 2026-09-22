import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { normalizeProduct } from '../lib/productData';
import type { Product } from '../types/product';
import { ArrowRight, Box, ExternalLink } from 'lucide-react';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const url = import.meta.env.VITE_LOGIVAULT_API_URL;
        const response = await fetch(`${url}?action=product&slug=${slug}`);
        const result = await response.json();
        
        if (result.status === 'success') {
          setProduct(normalizeProduct(result.data));
        } else {
          setError(true);
        }
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-24">
        <div className="flex flex-col items-center gap-4">
          <div className="text-company-purple font-display text-2xl tracking-tight">
            LogivaultAI
          </div>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-company-purple/40 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-company-purple/70 animate-pulse" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-company-purple animate-pulse" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center pt-24 pb-24 text-center max-w-lg mx-auto px-6">
        <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 mb-6 border border-gray-100">
          <Box size={24} />
        </div>
        <h1 className="text-2xl font-display text-company-dark mb-3">PRODUCT NOT FOUND</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          {error 
            ? "We couldn't load this product. Please try again later."
            : "This product may have moved, been unpublished, or does not exist."}
        </p>
        <Link to="/products" className="inline-flex items-center gap-2 bg-company-dark text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-black transition-colors">
          Explore Products <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700">
      {/* Product Hero */}
      <section className="text-center pt-12 pb-24 max-w-4xl mx-auto px-6">
        {product.logo && (
          <div className="flex justify-center mb-6">
            <img src={product.logo.url} alt={`${product.name} Logo`} className="h-16 object-contain" />
          </div>
        )}
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-medium uppercase tracking-wider mb-8">
          {product.category}
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display text-company-dark tracking-tight mb-6 leading-tight">
          {product.name}
        </h1>
        
        <p className="text-xl md:text-2xl text-company-purple font-medium mb-6">
          {product.tagline}
        </p>
        
        <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {product.websiteUrl && (
            <a 
              href={product.websiteUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-company-purple text-white px-8 py-3.5 rounded-full font-medium hover:bg-company-indigo transition-all shadow-lg shadow-company-purple/25 hover:shadow-company-purple/40 hover:-translate-y-0.5"
            >
              Open {product.name} <ExternalLink size={18} />
            </a>
          )}
          {product.documentationUrl && (
            <a 
              href={product.documentationUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-company-dark border border-gray-200 px-8 py-3.5 rounded-full font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Documentation
            </a>
          )}
        </div>

        {product.hero && (
          <div className="mt-16 rounded-3xl overflow-hidden border border-gray-200 shadow-2xl shadow-company-purple/10 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-company-dark/20 to-transparent pointer-events-none"></div>
            <img src={product.hero.url} alt={`${product.name} Interface`} className="w-full object-cover" />
          </div>
        )}
      </section>

      {/* Problem & Solution */}
      {(product.problemStatement || product.solution) && (
        <section className="py-24 border-t border-gray-100">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
            {product.problemStatement && (
              <div>
                <div className="text-company-purple/50 font-display text-4xl mb-6">01</div>
                <h2 className="text-sm font-semibold tracking-widest text-company-dark uppercase mb-4">The Problem</h2>
                <div className="text-lg text-gray-500 leading-relaxed whitespace-pre-wrap">
                  {product.problemStatement}
                </div>
              </div>
            )}
            
            {product.solution && (
              <div className="bg-gradient-to-br from-company-purple/[0.03] to-transparent p-8 md:p-12 rounded-3xl border border-company-purple/10">
                <div className="text-company-purple font-display text-4xl mb-6">02</div>
                <h2 className="text-sm font-semibold tracking-widest text-company-purple uppercase mb-4">The Solution</h2>
                <div className="text-xl text-company-dark leading-relaxed font-medium whitespace-pre-wrap">
                  {product.solution}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Capabilities */}
      {product.capabilities?.length > 0 && (
        <section className="py-24 border-t border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">Core Capabilities</h2>
            <p className="text-gray-500">The foundational engines powering {product.name}.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {product.capabilities.sort((a, b) => a.displayOrder - b.displayOrder).map((cap, i) => (
              <div key={cap.id} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-company-purple/30 transition-all">
                <div className="text-company-purple/30 font-display text-2xl mb-4">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-xl font-semibold text-company-dark mb-3">{cap.title}</h3>
                <p className="text-gray-500 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* How It Works */}
      {product.howItWorks && (
        <section className="py-24 border-t border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">How It Works</h2>
            <p className="text-gray-500">The underlying workflow sequence.</p>
          </div>
          <div className="max-w-3xl mx-auto bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100">
            <div className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap font-medium">
              {product.howItWorks}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      {product.features?.length > 0 && (
        <section className="py-24 border-t border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">Platform Features</h2>
            <p className="text-gray-500">Intelligent tools designed for scale.</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {product.features.sort((a, b) => a.displayOrder - b.displayOrder).map((feature, i) => (
              <div key={feature.id} className="flex gap-6 md:gap-12 py-8 border-b border-gray-100 last:border-0 group">
                <div className="text-company-purple font-display text-xl md:text-2xl pt-1 opacity-50 group-hover:opacity-100 transition-opacity">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-company-dark mb-2">{feature.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Use Cases */}
      {product.useCases?.length > 0 && (
        <section className="py-24 border-t border-gray-100">
          <div className="mb-16">
            <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">Use Cases</h2>
            <p className="text-gray-500">How {product.name} creates value in practice.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {product.useCases.sort((a, b) => a.displayOrder - b.displayOrder).map((uc, i) => (
              <div key={uc.id} className="bg-gray-50/50 p-8 rounded-3xl border border-gray-200/60">
                <div className="text-company-purple/50 font-display text-xl mb-4">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-xl font-semibold text-company-dark mb-3 uppercase tracking-wide text-sm">{uc.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-6">{uc.description}</p>
                
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                  <div>
                    <div className="text-xs font-semibold text-company-dark uppercase tracking-wider mb-1">For</div>
                    <div className="text-sm text-company-purple font-medium">{uc.audience}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-company-dark uppercase tracking-wider mb-1">Outcome</div>
                    <div className="text-sm text-green-600 font-medium">{uc.outcome}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technologies */}
      {product.technologies?.length > 0 && (
        <section className="py-24 border-t border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">Technology Stack</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {product.technologies.map((tech) => (
              <div key={tech.id} className="inline-flex flex-col items-center justify-center px-6 py-4 rounded-xl border border-gray-200 bg-white shadow-sm">
                <span className="text-xs font-medium text-company-purple uppercase tracking-wider mb-1">{tech.category}</span>
                <span className="text-company-dark font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Screenshots and Diagrams */}
      {(product.screenshots?.length || product.diagrams?.length) ? (
        <section className="py-24 border-t border-gray-100 bg-gray-50/50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">Inside {product.name}</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {product.screenshots?.map((screenshot, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
                  <img src={screenshot.url} alt="Screenshot" className="w-full h-auto object-contain" />
                </div>
              ))}
              {product.diagrams?.map((diagram, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white p-4">
                  <img src={diagram.url} alt="Architecture Diagram" className="w-full h-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Benefits */}
      {product.benefits?.length > 0 && (
        <section className="py-24 border-t border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display text-company-dark tracking-tight mb-4">Outcomes</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.benefits.sort((a, b) => a.displayOrder - b.displayOrder).map((benefit) => (
              <div key={benefit.id} className="bg-company-dark text-white p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-company-purple/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity blur-xl z-0 pointer-events-none"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-32 text-center border-t border-gray-100 bg-gradient-to-b from-transparent to-company-purple/[0.02]">
        <h2 className="text-4xl font-display text-company-dark tracking-tight mb-8">
          Ready to build with {product.name}?
        </h2>
        {product.websiteUrl ? (
          <a 
            href={product.websiteUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-company-purple text-white px-8 py-4 rounded-full font-medium hover:bg-company-indigo transition-all shadow-xl shadow-company-purple/20 hover:shadow-company-purple/40 hover:-translate-y-1 text-lg"
          >
            Start using {product.name} <ArrowRight size={20} />
          </a>
        ) : (
          <div className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-500 px-8 py-4 rounded-full font-medium text-lg">
            Coming Soon
          </div>
        )}
      </section>
    </div>
  );
}
