import { useState, useEffect } from 'react';
import { mediaService } from '../../services/mediaService';
import type { MediaAsset } from '../../types/media';
import MediaCard from '../../components/admin/media/MediaCard';
import MediaUploader from '../../components/admin/media/MediaUploader';
import { Upload, Search, Filter, AlertCircle, ImageIcon } from 'lucide-react';

export default function MediaLibrary() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [products, setProducts] = useState<{id: string, name: string}[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUploader, setShowUploader] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const fetchMedia = async () => {
    try {
      const token = localStorage.getItem('adminToken') || '';
      
      // We also need products for the association dropdown, ideally we'd fetch them here too.
      // For now, we'll fetch them from the products endpoint if available, else empty.
      try {
        const url = import.meta.env.VITE_LOGIVAULT_API_URL;
        const prodRes = await fetch(`${url}?action=adminProducts&token=${token}`);
        const prodData = await prodRes.json();
        if (prodData.status === 'success') {
          setProducts(prodData.data.map((p: any) => ({ id: p.id, name: p.name })));
        }
      } catch (e) {
        // ignore product fetch failure
      }

      const data = await mediaService.getAssets(token);
      setAssets(data);
      setError('');
    } catch (err: any) {
      setError('We couldn\'t load the media library. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleUpload = async (file: File, metadata: Partial<MediaAsset>) => {
    const token = localStorage.getItem('adminToken') || '';
    const newAsset = await mediaService.uploadAsset(token, file, metadata);
    setAssets(prev => [newAsset, ...prev]);
  };

  const handleDelete = async (id: string) => {
    // Media deletion safety check
    // In a real app, the backend should block deletion if referenced.
    // For now we assume the backend throws if it's strictly referenced, or we just warn.
    if (!confirm('Are you sure you want to delete this asset? This action cannot be undone.')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('adminToken') || '';
      await mediaService.deleteAsset(token, id);
      setAssets(prev => prev.filter(a => a.id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to delete asset');
    }
  };

  const filteredAssets = assets.filter(asset => {
    if (typeFilter !== 'all' && asset.assetType !== typeFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return asset.name.toLowerCase().includes(q) || asset.assetType.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display text-company-dark tracking-tight">Media Library</h1>
          <p className="text-gray-500 mt-1">Manage global assets and product media.</p>
        </div>
        <button onClick={() => setShowUploader(true)} className="flex items-center gap-2 bg-company-purple text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-company-indigo transition-colors shadow-sm">
          <Upload size={18} /> Upload Asset
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search assets by name..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-company-purple focus:bg-white transition-all text-sm"
          />
        </div>
        <div className="w-full md:w-48 relative shrink-0">
          <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-company-purple focus:bg-white transition-all text-sm appearance-none"
          >
            <option value="all">All Types</option>
            <option value="logo">Logos</option>
            <option value="hero">Hero Images</option>
            <option value="screenshot">Screenshots</option>
            <option value="diagram">Diagrams</option>
            <option value="document">Documents</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-center gap-4 text-red-700">
          <AlertCircle size={24} className="shrink-0" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm animate-pulse">
              <div className="aspect-video bg-gray-100"></div>
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                <div className="h-3 bg-gray-100 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 mx-auto mb-6">
            <ImageIcon size={32} />
          </div>
          <h2 className="text-xl font-display text-company-dark mb-2">No assets found</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            {searchQuery || typeFilter !== 'all' 
              ? "No assets match your search criteria. Try adjusting your filters." 
              : "Upload your first LogivaultAI asset to start building your media library."}
          </p>
          {!searchQuery && typeFilter === 'all' && (
            <button onClick={() => setShowUploader(true)} className="inline-flex items-center gap-2 bg-company-purple text-white px-6 py-3 rounded-xl font-medium hover:bg-company-indigo transition-colors shadow-sm">
              <Upload size={18} /> Upload Asset
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAssets.map(asset => (
            <MediaCard 
              key={asset.id} 
              asset={asset} 
              onDelete={handleDelete}
              productName={products.find(p => p.id === asset.productId)?.name}
            />
          ))}
        </div>
      )}

      {showUploader && (
        <MediaUploader 
          onUpload={handleUpload} 
          onClose={() => setShowUploader(false)} 
          products={products}
        />
      )}
    </div>
  );
}
