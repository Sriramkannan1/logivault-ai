import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { companyService } from '../../services/companyService';
import type { CompanyProfile } from '../../types/company';
import type { Product } from '../../types/product';

export default function About() {
  const [company, setCompany] = useState<CompanyProfile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [compData, prodRes] = await Promise.all([
          companyService.getCompany(),
          fetch(`${import.meta.env.VITE_LOGIVAULT_API_URL}?action=products`).then(r => r.json())
        ]);
        
        setCompany(compData);
        if (prodRes.status === 'success') {
          setProducts(prodRes.data.filter((p: any) => p.status === 'PUBLISHED'));
        }
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-24">
        <div className="flex flex-col items-center gap-4">
          <div className="text-company-purple font-display text-2xl tracking-tight">LogivaultAI</div>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-company-purple/40 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-company-purple/70 animate-pulse" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-company-purple animate-pulse" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-2xl font-display text-company-dark mb-3">We couldn't load the company information.</h1>
        <p className="text-gray-500 mb-8">Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="text-center pt-24 pb-24 max-w-4xl mx-auto px-6">
        <h1 className="text-sm font-semibold tracking-widest text-company-purple uppercase mb-6">{company.name}</h1>
        <h2 className="text-4xl md:text-6xl font-display text-company-dark tracking-tight mb-8 leading-tight">
          {company.shortDescription}
        </h2>
      </section>

      {/* Story / Description */}
      {company.description && (
        <section className="py-24 border-t border-gray-100 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-xl md:text-2xl text-company-dark leading-relaxed font-medium whitespace-pre-wrap">
              {company.description}
            </div>
          </div>
        </section>
      )}

      {/* Vision & Mission */}
      {(company.vision || company.mission || company.philosophy) && (
        <section className="py-24 border-t border-gray-100 bg-gray-50/50">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">
            {company.vision && (
              <div>
                <h3 className="text-sm font-semibold tracking-widest text-company-purple uppercase mb-6">Vision</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{company.vision}</p>
              </div>
            )}
            {company.mission && (
              <div>
                <h3 className="text-sm font-semibold tracking-widest text-company-purple uppercase mb-6">Mission</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{company.mission}</p>
              </div>
            )}
            {company.philosophy && (
              <div>
                <h3 className="text-sm font-semibold tracking-widest text-company-purple uppercase mb-6">Philosophy</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{company.philosophy}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Product Ecosystem */}
      {products.length > 0 && (
        <section className="py-24 border-t border-gray-100 bg-company-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-company-purple via-company-dark to-company-dark"></div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl font-display mb-16 text-center">Product Ecosystem</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <Link key={product.id} to={`/products/${product.slug}`} className="group block bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                  <h3 className="text-xl font-semibold mb-3 flex items-center justify-between">
                    {product.name}
                    <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{product.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Founder */}
      {(company.founder.name || company.founder.role) && (
        <section className="py-32 border-t border-gray-100 bg-white">
          <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-sm font-semibold tracking-widest text-company-purple uppercase mb-4">Founder</h2>
              <h3 className="text-4xl font-display text-company-dark mb-2">{company.founder.name}</h3>
              <p className="text-lg text-gray-500 mb-8">{company.founder.role}</p>
              
              {company.founder.bio && (
                <div className="text-lg text-gray-600 leading-relaxed whitespace-pre-wrap">
                  {company.founder.bio}
                </div>
              )}
            </div>
            
            <div className="w-full md:w-1/3 shrink-0">
              {company.founder.image ? (
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative group">
                  <div className="absolute inset-0 bg-company-purple/10 mix-blend-multiply group-hover:opacity-0 transition-opacity"></div>
                  <img src={company.founder.image.url} alt={company.founder.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="aspect-square rounded-full bg-company-purple/5 border border-company-purple/10 flex items-center justify-center p-8 text-center">
                  <span className="text-6xl font-display text-company-purple/20">{company.founder.name.charAt(0)}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-32 text-center border-t border-gray-100 bg-gradient-to-b from-transparent to-company-purple/[0.02]">
        <h2 className="text-4xl font-display text-company-dark tracking-tight mb-8">
          Let's build something intelligent.
        </h2>
        <Link 
          to="/contact" 
          className="inline-flex items-center justify-center gap-2 bg-company-purple text-white px-8 py-4 rounded-full font-medium hover:bg-company-indigo transition-all shadow-xl shadow-company-purple/20 hover:shadow-company-purple/40 hover:-translate-y-1 text-lg"
        >
          Contact {company.name} <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
}
