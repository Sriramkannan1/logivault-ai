import { useState, useEffect } from 'react';
import { mediaService } from '../../../services/mediaService';
import type { MediaAsset, MediaReference } from '../../../types/media';
import { Image as ImageIcon, X, Check, Search } from 'lucide-react';

interface Props {
  value?: MediaReference | MediaReference[];
  onChange: (value: any) => void;
  multiple?: boolean;
  assetType?: MediaAsset['assetType'];
}

export default function MediaSelector({ value, onChange, multiple = false, assetType }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const selectedArray = multiple 
    ? (Array.isArray(value) ? value : []) 
    : (value ? [value as MediaReference] : []);

  const fetchAssets = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken') || '';
      const data = await mediaService.getAssets(token);
      setAssets(assetType ? data.filter(a => a.assetType === assetType) : data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchAssets();
    }
  }, [isOpen]);

  const handleSelect = (asset: MediaAsset) => {
    const ref: MediaReference = { mediaId: asset.id, url: asset.url };
    
    if (multiple) {
      const exists = selectedArray.find(a => a.mediaId === asset.id);
      if (exists) {
        onChange(selectedArray.filter(a => a.mediaId !== asset.id));
      } else {
        onChange([...selectedArray, ref]);
      }
    } else {
      onChange(ref);
      setIsOpen(false);
    }
  };

  const filteredAssets = assets.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      {/* Trigger / Display */}
      <div className={`grid gap-4 ${multiple ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1'}`}>
        {selectedArray.map(sel => (
          <div key={sel.mediaId} className="relative aspect-video rounded-xl border border-gray-200 overflow-hidden group bg-gray-50 flex items-center justify-center">
            <img src={sel.url} alt="Selected" className="w-full h-full object-contain" />
            <button 
              type="button"
              onClick={() => multiple ? onChange(selectedArray.filter(a => a.mediaId !== sel.mediaId)) : onChange(undefined)}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 text-gray-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:text-red-600 shadow-sm"
            >
              <X size={16} />
            </button>
          </div>
        ))}

        {(!value || multiple) && (
          <button 
            type="button"
            onClick={() => setIsOpen(true)}
            className="aspect-video rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-500 hover:text-company-purple hover:border-company-purple hover:bg-company-purple/5 transition-colors gap-2"
          >
            <ImageIcon size={24} />
            <span className="text-sm font-medium">Select Media</span>
          </button>
        )}
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[80vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-display font-semibold text-company-dark">Select Media {assetType && `(${assetType})`}</h3>
              <button type="button" onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search assets..." 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:border-company-purple outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {loading ? (
                <div className="flex items-center justify-center h-32 text-gray-400">Loading...</div>
              ) : filteredAssets.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-gray-400 gap-2">
                  <ImageIcon size={32} className="opacity-50" />
                  <p>No matching assets found.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {filteredAssets.map(asset => {
                    const isSelected = selectedArray.some(a => a.mediaId === asset.id);
                    return (
                      <div 
                        key={asset.id}
                        onClick={() => handleSelect(asset)}
                        className={`relative aspect-video rounded-xl border-2 cursor-pointer overflow-hidden bg-gray-50 flex items-center justify-center transition-all ${
                          isSelected ? 'border-company-purple shadow-sm' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {asset.mimeType.startsWith('image/') ? (
                          <img src={asset.url} alt={asset.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-xs uppercase font-semibold text-gray-400">{asset.mimeType.split('/')[1] || 'FILE'}</span>
                        )}
                        
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-company-purple text-white flex items-center justify-center shadow-sm animate-in zoom-in">
                            <Check size={14} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {multiple && (
              <div className="p-4 border-t border-gray-100 flex justify-end">
                <button 
                  type="button" 
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2 bg-company-purple text-white rounded-lg text-sm font-medium hover:bg-company-indigo transition-colors"
                >
                  Done ({selectedArray.length} selected)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
