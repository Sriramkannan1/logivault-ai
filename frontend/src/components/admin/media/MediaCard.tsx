import { ExternalLink, Copy, Trash2, Eye, File as FileIcon, MoreVertical } from 'lucide-react';
import type { MediaAsset } from '../../../types/media';
import { useState } from 'react';

interface Props {
  asset: MediaAsset;
  onDelete: (id: string) => void;
  productName?: string;
}

export default function MediaCard({ asset, onDelete, productName }: Props) {
  const [showMenu, setShowMenu] = useState(false);
  
  const isImage = asset.mimeType.startsWith('image/');
  
  const handleCopyUrl = () => {
    navigator.clipboard.writeText(asset.url);
    setShowMenu(false);
    // Ideally add a toast here
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow group relative">
      <div className="aspect-video bg-gray-50 border-b border-gray-100 relative overflow-hidden flex items-center justify-center">
        {isImage ? (
          <img 
            src={asset.url} 
            alt={asset.name} 
            className="w-full h-full object-contain"
            loading="lazy"
          />
        ) : (
          <div className="text-gray-400 flex flex-col items-center">
            <FileIcon size={48} className="mb-2 opacity-50" />
            <span className="text-xs font-medium uppercase tracking-wider">{asset.mimeType.split('/')[1] || 'FILE'}</span>
          </div>
        )}
        
        {/* Actions Overlay */}
        <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <a href={asset.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white hover:text-company-dark transition-colors backdrop-blur-sm" title="Preview">
            <Eye size={18} />
          </a>
          <button onClick={handleCopyUrl} className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white hover:text-company-dark transition-colors backdrop-blur-sm" title="Copy URL">
            <Copy size={18} />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-medium text-company-dark truncate flex-1" title={asset.name}>{asset.name}</h3>
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="text-gray-400 hover:text-company-purple p-1 rounded-lg hover:bg-gray-50 transition-colors">
              <MoreVertical size={16} />
            </button>
            
            {showMenu && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 shadow-lg rounded-xl overflow-hidden z-10 animate-in fade-in slide-in-from-top-2 duration-200">
                <button onClick={handleCopyUrl} className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <Copy size={14} /> Copy URL
                </button>
                <a href={asset.url} target="_blank" rel="noopener noreferrer" className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <ExternalLink size={14} /> Open in new tab
                </a>
                <div className="h-px bg-gray-100 my-1"></div>
                <button onClick={() => { setShowMenu(false); onDelete(asset.id); }} className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium">
                  <Trash2 size={14} /> Delete Asset
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
          <span className="uppercase tracking-wider font-semibold text-company-purple/70">{asset.assetType}</span>
          <span>&bull;</span>
          <span>{(asset.size / 1024).toFixed(1)} KB</span>
          {productName && (
            <>
              <span>&bull;</span>
              <span className="truncate max-w-[100px]" title={productName}>{productName}</span>
            </>
          )}
        </div>
      </div>
      
      {showMenu && (
        <div className="fixed inset-0 z-0" onClick={() => setShowMenu(false)}></div>
      )}
    </div>
  );
}
