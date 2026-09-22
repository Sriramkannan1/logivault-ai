import { useState, useRef } from 'react';
import { Upload, X, File as FileIcon, Image as ImageIcon } from 'lucide-react';
import type { MediaAsset } from '../../../types/media';

interface Props {
  onUpload: (file: File, metadata: Partial<MediaAsset>) => Promise<void>;
  onClose: () => void;
  products?: { id: string; name: string }[];
}

const ALLOWED_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
  'application/pdf'
];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export default function MediaUploader({ onUpload, onClose, products = [] }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [assetType, setAssetType] = useState<MediaAsset['assetType']>('other');
  const [productId, setProductId] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const selected = e.target.files?.[0];
    if (!selected) return;
    
    if (!ALLOWED_TYPES.includes(selected.type)) {
      setError('Unsupported file type. Please upload PNG, JPEG, WEBP, SVG, or PDF.');
      return;
    }
    
    if (selected.size > MAX_SIZE) {
      setError('File is too large. Please upload an asset smaller than 5MB.');
      return;
    }
    
    setFile(selected);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    
    setUploading(true);
    setError('');
    try {
      await onUpload(file, {
        assetType,
        productId: productId || undefined
      });
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to upload asset.');
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-display text-company-dark">Upload Asset</h2>
          <button onClick={onClose} disabled={uploading} className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm font-medium border border-red-100">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select File</label>
            {!file ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-company-purple hover:bg-company-purple/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 mx-auto mb-3 group-hover:bg-company-purple/10 group-hover:text-company-purple transition-colors">
                  <Upload size={24} />
                </div>
                <p className="text-sm font-medium text-company-dark mb-1">Click to browse files</p>
                <p className="text-xs text-gray-500">PNG, JPG, WEBP, SVG, PDF up to 5MB</p>
              </div>
            ) : (
              <div className="border border-gray-200 rounded-xl p-4 flex items-center gap-4 bg-gray-50">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-company-purple shrink-0">
                  {file.type.startsWith('image/') ? <ImageIcon size={20} /> : <FileIcon size={20} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-company-dark truncate">{file.name}</p>
                  <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button type="button" onClick={() => setFile(null)} disabled={uploading} className="text-gray-400 hover:text-red-500 p-2 disabled:opacity-50">
                  <X size={18} />
                </button>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileSelect} 
              accept={ALLOWED_TYPES.join(',')} 
              className="hidden" 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Asset Type</label>
              <select 
                value={assetType}
                onChange={e => setAssetType(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-company-purple outline-none text-sm bg-white"
                disabled={uploading}
              >
                <option value="other">General Asset</option>
                <option value="logo">Logo</option>
                <option value="hero">Hero Image</option>
                <option value="thumbnail">Thumbnail</option>
                <option value="screenshot">Screenshot</option>
                <option value="diagram">Diagram</option>
                <option value="document">Document</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Associated Product</label>
              <select 
                value={productId}
                onChange={e => setProductId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-company-purple outline-none text-sm bg-white"
                disabled={uploading}
              >
                <option value="">None (Global)</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
            <button type="button" onClick={onClose} disabled={uploading} className="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50">
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={!file || uploading} 
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-company-purple text-white hover:bg-company-indigo transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Uploading...
                </>
              ) : (
                'Upload Asset'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
