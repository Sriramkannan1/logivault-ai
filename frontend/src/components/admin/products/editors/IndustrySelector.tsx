import type { ProductIndustry } from '../../../../types/product';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  items: ProductIndustry[];
  onChange: (items: ProductIndustry[]) => void;
}

export default function IndustrySelector({ items, onChange }: Props) {
  const handleAdd = () => {
    const newItem: ProductIndustry = {
      id: crypto.randomUUID(), // In a real app this would select from existing DB industries
      name: ''
    };
    onChange([...items, newItem]);
  };

  const handleUpdate = (id: string, name: string) => {
    onChange(items.map(item => item.id === id ? { ...item, name } : item));
  };

  const handleRemove = (id: string) => {
    onChange(items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">No industries associated yet.</p>
          <button onClick={handleAdd} className="flex items-center gap-2 mx-auto bg-company-purple text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-company-indigo transition-colors">
            <Plus size={16} /> Add Industry
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 shadow-sm items-center">
              <div className="flex-1">
                <input 
                  type="text" 
                  value={item.name || ''} 
                  onChange={e => handleUpdate(item.id, e.target.value)} 
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm" 
                  placeholder="e.g. Healthcare" 
                />
              </div>
              <button onClick={() => handleRemove(item.id)} className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          
          <button onClick={handleAdd} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-medium hover:border-company-purple hover:text-company-purple transition-colors flex justify-center items-center gap-2">
            <Plus size={18} /> Add Another Industry
          </button>
        </div>
      )}
    </div>
  );
}
