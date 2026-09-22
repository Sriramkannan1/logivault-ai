import type { ProductUseCase } from '../../../../types/product';
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown } from 'lucide-react';

interface Props {
  items: ProductUseCase[];
  onChange: (items: ProductUseCase[]) => void;
}

export default function UseCaseEditor({ items, onChange }: Props) {
  const handleAdd = () => {
    const newItem: ProductUseCase = {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      audience: '',
      outcome: '',
      displayOrder: items.length
    };
    onChange([...items, newItem]);
  };

  const handleUpdate = (id: string, field: keyof ProductUseCase, value: any) => {
    onChange(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleRemove = (id: string) => {
    onChange(items.filter(item => item.id !== id));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    if (index + direction < 0 || index + direction >= items.length) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index + direction];
    newItems[index + direction] = temp;
    
    // Update display orders
    newItems.forEach((item, idx) => item.displayOrder = idx);
    onChange(newItems);
  };

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">No use cases added yet.</p>
          <button onClick={handleAdd} className="flex items-center gap-2 mx-auto bg-company-purple text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-company-indigo transition-colors">
            <Plus size={16} /> Add Use Case
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 shadow-sm group">
              <div className="flex flex-col gap-1 items-center justify-center text-gray-300">
                <button onClick={() => handleMove(index, -1)} disabled={index === 0} className="hover:text-company-purple disabled:opacity-30"><ChevronUp size={20} /></button>
                <GripVertical size={20} className="opacity-30" />
                <button onClick={() => handleMove(index, 1)} disabled={index === items.length - 1} className="hover:text-company-purple disabled:opacity-30"><ChevronDown size={20} /></button>
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Use Case Title *</label>
                  <input type="text" value={item.title} onChange={e => handleUpdate(item.id, 'title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm" placeholder="e.g. Automated Resume Parsing" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Target Audience</label>
                    <input type="text" value={item.audience} onChange={e => handleUpdate(item.id, 'audience', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm" placeholder="e.g. HR Directors" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Expected Outcome</label>
                    <input type="text" value={item.outcome} onChange={e => handleUpdate(item.id, 'outcome', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm" placeholder="e.g. 5x faster processing" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Detailed Description *</label>
                  <textarea value={item.description} onChange={e => handleUpdate(item.id, 'description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none text-sm h-20 resize-none" placeholder="Describe the workflow in practice..." />
                </div>
              </div>

              <div className="w-10 flex justify-end">
                <button onClick={() => handleRemove(item.id)} className="text-gray-400 hover:text-red-500 h-fit p-2 rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          
          <button onClick={handleAdd} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-medium hover:border-company-purple hover:text-company-purple transition-colors flex justify-center items-center gap-2">
            <Plus size={18} /> Add Another Use Case
          </button>
        </div>
      )}
    </div>
  );
}
