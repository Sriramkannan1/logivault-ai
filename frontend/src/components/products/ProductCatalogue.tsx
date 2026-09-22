import { motion } from 'framer-motion';

const MOCK_PRODUCTS = [
  {
    id: '1',
    slug: 'build-rex',
    name: 'Build-ReX',
    tagline: 'Agentic Resume Engineering Platform',
    category: 'Career AI',
    shortDescription: 'Evidence-driven AI for professional resume creation and career analysis.',
    status: 'ACTIVE',
  },
  {
    id: '2',
    slug: 'forgeos',
    name: 'ForgeOS',
    tagline: 'Enterprise AI Operating System',
    category: 'Enterprise AI',
    shortDescription: 'Unified intelligence layer for enterprise operations and decision making.',
    status: 'ACTIVE',
  },
  {
    id: '3',
    slug: 'future-ai',
    name: 'Future AI',
    tagline: 'Coming Soon',
    category: 'Research',
    shortDescription: 'Next generation capabilities currently in active development.',
    status: 'COMING_SOON',
  }
];

export default function ProductCatalogue() {
  return (
    <div className="pt-12">
      <div className="mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display text-company-dark mb-4"
        >
          Our Products
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-company-muted font-light"
        >
          A growing ecosystem of intelligent software.
        </motion.p>
      </div>

      {/* Filters (Mock) */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {['All', 'AI', 'Enterprise', 'Productivity', 'Coming Soon'].map((filter, i) => (
          <button 
            key={filter}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? 'bg-company-purple text-white shadow-md' : 'bg-white border border-company-purple/10 text-company-dark hover:border-company-purple/30'}`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_PRODUCTS.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="glass-panel p-8 flex flex-col h-full group relative overflow-hidden"
          >
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-company-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-xs font-bold tracking-wider text-company-purple uppercase mb-4">
                {product.category}
              </div>
              <h3 className="text-2xl font-semibold text-company-dark mb-2">
                {product.name}
              </h3>
              <p className="text-sm font-medium text-company-indigo mb-4">
                {product.tagline}
              </p>
              <p className="text-company-muted text-sm leading-relaxed mb-8 flex-grow">
                {product.shortDescription}
              </p>
              
              <div className="mt-auto flex items-center justify-between pt-6 border-t border-company-purple/10">
                <span className="text-xs font-medium px-2.5 py-1 bg-company-purple/5 rounded-full text-company-dark">
                  {product.status === 'ACTIVE' ? '● Live' : 'Coming Soon'}
                </span>
                <a href={`/products/${product.slug}`} className="text-sm font-medium text-company-purple flex items-center gap-1 group-hover:gap-2 transition-all">
                  Explore Product <span className="text-lg">→</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
