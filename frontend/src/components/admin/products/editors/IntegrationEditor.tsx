import type { ProductIntegration } from '../../../../types/product';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  items: ProductIntegration[];
  onChange: (items: ProductIntegration[]) => void;
}

export default function IntegrationEditor({ items, onChange }: Props) {
  const handleAdd = () => {
    const newItem: ProductIntegration = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
      url: ''
    };
    onChange([...items, newItem]);
  };

  const handleUpdate = (id: string, field: keyof ProductIntegration, value: any) => {
    onChange(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleRemove = (id: string) => {
    onChange(items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">No integrations added yet.</p>
          <button onClick={handleAdd} className="flex items-center gap-2 mx-auto bg-company-purple text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-company-indigo transition-colors">
            <Plus size={16} /> Add Integration
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 shadow-sm group">
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Integration Name *</label>
                    <input type="text" value={item.name} onChange={e => handleUpdate(item.id, 'name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm" placeholder="e.g. GitHub" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">URL (Optional)</label>
                    <input type="text" value={item.url || ''} onChange={e => handleUpdate(item.id, 'url', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm" placeholder="https://..." />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                  <input type="text" value={item.description || ''} onChange={e => handleUpdate(item.id, 'description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm" placeholder="Optional context..." />
                </div>
              </div>
              <div className="w-10 flex justify-end items-start">
                <button onClick={() => handleRemove(item.id)} className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          
          <button onClick={handleAdd} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-medium hover:border-company-purple hover:text-company-purple transition-colors flex justify-center items-center gap-2">
            <Plus size={18} /> Add Another Integration
          </button>
        </div>
      )}
    </div>
  );
}
