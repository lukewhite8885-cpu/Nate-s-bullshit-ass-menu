
import React from 'react';
import { MenuItem } from '../types';

interface ItemListProps {
  items: MenuItem[];
  isGenerating: boolean;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<MenuItem>) => void;
  onAIDesc: (id: string, name: string) => void;
}

const ItemList: React.FC<ItemListProps> = ({ items, onAdd, onRemove, onUpdate, onAIDesc, isGenerating }) => {
  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate(id, { imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider">Menu Contents</h3>
        <button 
          onClick={onAdd}
          className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-stone-800 transition"
        >
          + Add Item
        </button>
      </div>

      <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
        {items.map((item, idx) => (
          <div key={item.id} className="p-4 bg-stone-50 rounded-xl border border-stone-200 relative group">
            <button 
              onClick={() => onRemove(item.id)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-sm border border-red-200"
            >
              &times;
            </button>
            <div className="grid grid-cols-1 gap-3">
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-stone-400 mb-1 uppercase">Name</label>
                  <input 
                    type="text" 
                    value={item.name} 
                    onChange={e => onUpdate(item.id, { name: e.target.value })}
                    className="w-full bg-white border border-stone-200 rounded px-2 py-1 text-sm focus:outline-amber-500"
                    placeholder="Item name..."
                  />
                </div>
                <div className="w-24">
                  <label className="block text-[10px] font-bold text-stone-400 mb-1 uppercase">Price</label>
                  <input 
                    type="text" 
                    value={item.price} 
                    onChange={e => onUpdate(item.id, { price: e.target.value })}
                    className="w-full bg-white border border-stone-200 rounded px-2 py-1 text-sm focus:outline-amber-500"
                    placeholder="9.99"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[10px] font-bold text-stone-400 uppercase">Description</label>
                  <button 
                    onClick={() => onAIDesc(item.id, item.name)}
                    disabled={isGenerating || !item.name}
                    className="text-[10px] font-bold text-amber-600 hover:text-amber-700 disabled:text-stone-300 flex items-center gap-1"
                  >
                    {isGenerating ? 'Thinking...' : '✨ Magic Write'}
                  </button>
                </div>
                <textarea 
                  value={item.description} 
                  onChange={e => onUpdate(item.id, { description: e.target.value })}
                  className="w-full bg-white border border-stone-200 rounded px-2 py-1 text-xs h-16 resize-none focus:outline-amber-500"
                  placeholder="Tell them why it's good..."
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-stone-400 mb-1 uppercase">Category</label>
                  <input 
                    type="text" 
                    value={item.category} 
                    onChange={e => onUpdate(item.id, { category: e.target.value })}
                    className="w-full bg-white border border-stone-200 rounded px-2 py-1 text-xs focus:outline-amber-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                   <label className="cursor-pointer bg-white border border-stone-200 p-1.5 rounded hover:bg-stone-100 transition">
                      <svg className="w-4 h-4 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(item.id, e)} />
                   </label>
                   {item.imageUrl && (
                     <div className="w-8 h-8 rounded border border-stone-200 overflow-hidden">
                       <img src={item.imageUrl} className="w-full h-full object-cover" alt="item" />
                     </div>
                   )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-8 border-2 border-dashed border-stone-200 rounded-2xl">
            <p className="text-sm text-stone-400">No items added yet.</p>
            <button onClick={onAdd} className="text-amber-600 font-bold text-sm mt-2">Add your first dish</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemList;
