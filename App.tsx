
import React, { useState, useCallback, useRef } from 'react';
import { MenuTemplate, MenuItem, BusinessInfo, MenuState } from './types';
import Header from './components/Header';
import BusinessForm from './components/BusinessForm';
import ItemList from './components/ItemList';
import MenuPreview from './components/MenuPreview';
import { generateDescription } from './services/gemini';

const INITIAL_BUSINESS: BusinessInfo = {
  name: "Nate's Horrible Cooking",
  tagline: "Prolific flavors for the non-believers",
  phone: "555-0123",
  address: "123 Flavor Street, Hotdog City",
  website: "www.nateshorriblecooking.com",
};

const INITIAL_ITEMS: MenuItem[] = [
  { id: '1', name: 'The Mystery Dog', description: 'A culinary gamble that pays off in flavor. Secret spices and grilled onions.', price: '12.99', category: 'Mains' },
  { id: '2', name: 'Non-Believer Burger', description: 'Proof that great taste exists. Triple stacked beef with house sauce.', price: '15.50', category: 'Mains' },
];

export default function App() {
  const [menu, setMenu] = useState<MenuState>({
    business: INITIAL_BUSINESS,
    items: INITIAL_ITEMS,
    template: MenuTemplate.MODERN_EARTH,
    accentColor: '#78350f', // amber-900
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'items' | 'preview'>('info');

  const updateBusiness = (info: Partial<BusinessInfo>) => {
    setMenu(prev => ({ ...prev, business: { ...prev.business, ...info } }));
  };

  const addItem = () => {
    if (menu.items.length >= 20) return alert("Maximum 20 items reached.");
    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: '',
      description: '',
      price: '',
      category: 'General',
    };
    setMenu(prev => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id: string) => {
    setMenu(prev => ({ ...prev, items: prev.items.filter(i => i.id !== id) }));
  };

  const updateItem = (id: string, updates: Partial<MenuItem>) => {
    setMenu(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, ...updates } : item)
    }));
  };

  const handleAIDescription = async (id: string, name: string) => {
    if (!name) return alert("Please enter an item name first.");
    setIsGenerating(true);
    const desc = await generateDescription(name, "fresh ingredients and house-made spices");
    updateItem(id, { description: desc });
    setIsGenerating(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-6 no-print">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-1 flex gap-1">
            <button 
              onClick={() => setActiveTab('info')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${activeTab === 'info' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-50'}`}
            >
              Business Info
            </button>
            <button 
              onClick={() => setActiveTab('items')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${activeTab === 'items' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-50'}`}
            >
              Menu Items ({menu.items.length}/20)
            </button>
            <button 
              onClick={() => setActiveTab('preview')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition lg:hidden ${activeTab === 'preview' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-50'}`}
            >
              Preview
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
            <div className="p-6">
              {activeTab === 'info' && (
                <BusinessForm 
                  info={menu.business} 
                  onChange={updateBusiness} 
                  template={menu.template}
                  onTemplateChange={(t) => setMenu(prev => ({...prev, template: t}))}
                />
              )}
              {activeTab === 'items' && (
                <ItemList 
                  items={menu.items} 
                  onAdd={addItem} 
                  onRemove={removeItem} 
                  onUpdate={updateItem}
                  onAIDesc={handleAIDescription}
                  isGenerating={isGenerating}
                />
              )}
              {activeTab === 'preview' && (
                <div className="lg:hidden">
                  <p className="text-sm text-stone-500 mb-4 italic">Scroll down to see the full menu preview.</p>
                  <button 
                    onClick={handlePrint}
                    className="w-full bg-amber-700 text-white py-3 rounded-xl font-bold hover:bg-amber-800 transition shadow-lg mb-4"
                  >
                    Print Full Menu (Double Sided)
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="hidden lg:block bg-stone-900 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="font-bold text-lg mb-2">Ready to Prolificate?</h3>
            <p className="text-stone-400 text-sm mb-6">Your menu is automatically saved. Print it double-sided for the full experience, or export it to your website.</p>
            <button 
              onClick={handlePrint}
              className="w-full bg-amber-500 text-stone-950 py-3 rounded-xl font-bold hover:bg-amber-400 transition shadow-lg"
            >
              Print Menu (2 Pages)
            </button>
          </div>
        </div>

        {/* Preview Area */}
        <div className={`lg:col-span-8 ${activeTab !== 'preview' ? 'hidden lg:block' : 'block'}`}>
          <div className="sticky top-8 space-y-8">
            <div className="flex items-center justify-between mb-2 no-print">
              <h2 className="text-2xl font-bold text-stone-800">Live Preview</h2>
              <div className="flex gap-2">
                <span className="text-xs font-medium text-stone-500 uppercase tracking-widest px-3 py-1 bg-stone-200 rounded-full">Double Sided View</span>
              </div>
            </div>
            
            <MenuPreview menu={menu} />
          </div>
        </div>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-8 text-center no-print">
        <p className="text-stone-500 text-sm">Nate's Horrible Cooking Menu Generation Prolificator &copy; 2024</p>
        <p className="text-stone-400 text-xs mt-1 italic">Professional Tools for Serious Flavor Vendors.</p>
      </footer>
    </div>
  );
}
