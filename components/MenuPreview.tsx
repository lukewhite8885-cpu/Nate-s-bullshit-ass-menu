
import React from 'react';
import { MenuState, MenuTemplate } from '../types';

interface MenuPreviewProps {
  menu: MenuState;
}

const MenuPreview: React.FC<MenuPreviewProps> = ({ menu }) => {
  const { business, items, template } = menu;

  const getTemplateStyles = () => {
    switch (template) {
      case MenuTemplate.SLEEK_DARK:
        return {
          container: "bg-stone-900 text-stone-100",
          accent: "text-amber-400",
          border: "border-stone-800",
          font: "font-sans",
          header: "text-amber-500",
        };
      case MenuTemplate.TRADITIONAL_BISTRO:
        return {
          container: "bg-white text-stone-900",
          accent: "text-red-600",
          border: "border-red-100",
          font: "font-serif",
          header: "text-stone-900 border-b-2 border-red-600 inline-block",
        };
      case MenuTemplate.MINIMALIST:
        return {
          container: "bg-white text-stone-900",
          accent: "text-stone-900",
          border: "border-stone-100",
          font: "font-sans",
          header: "text-stone-900",
        };
      default: // MODERN_EARTH
        return {
          container: "bg-[#fdfbf7] text-stone-900",
          accent: "text-amber-900",
          border: "border-stone-200",
          font: "font-serif",
          header: "text-amber-900",
        };
    }
  };

  const styles = getTemplateStyles();

  // Group items by category
  const categories = Array.from(new Set(items.map(i => i.category || 'Other')));

  return (
    <div className="space-y-12">
      {/* Front Page / Cover */}
      <div className="print-page">
        <div className={`aspect-[1/1.41] w-full max-w-[500px] mx-auto shadow-2xl overflow-hidden relative flex flex-col items-center justify-center p-12 text-center ${styles.container} ${styles.font} border ${styles.border}`}>
          {/* Decorative border */}
          <div className={`absolute inset-4 border ${styles.border} pointer-events-none`}></div>
          
          <div className="z-10 space-y-8">
            {business.logoUrl ? (
              <img src={business.logoUrl} className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-white shadow-lg" alt="logo" />
            ) : (
              <div className={`w-24 h-24 mx-auto rounded-full ${styles.accent} bg-opacity-10 border-2 ${styles.border} flex items-center justify-center text-4xl font-black`}>
                {business.name.charAt(0)}
              </div>
            )}
            
            <div>
              <h1 className={`text-4xl md:text-5xl font-black mb-2 ${styles.header}`}>{business.name}</h1>
              <p className="text-xl opacity-70 italic">{business.tagline}</p>
            </div>

            <div className="h-0.5 w-16 bg-current mx-auto opacity-30"></div>

            <div className="space-y-1 text-sm opacity-80 uppercase tracking-widest font-bold">
              <p>{business.phone}</p>
              <p>{business.website}</p>
              <p className="mt-4 max-w-xs mx-auto text-xs font-normal capitalize tracking-normal">{business.address}</p>
            </div>
          </div>

          <div className="absolute bottom-8 left-0 right-0 text-[10px] uppercase tracking-[0.3em] opacity-40">
            Est. 2024 • Handcrafted Quality
          </div>
        </div>
        <p className="text-center text-stone-400 text-xs mt-4 no-print">Front Cover (Side A)</p>
      </div>

      {/* Back Page / Main Menu */}
      <div className="print-page">
        <div className={`aspect-[1/1.41] w-full max-w-[500px] mx-auto shadow-2xl overflow-hidden relative p-8 md:p-12 ${styles.container} ${styles.font} border ${styles.border}`}>
          <div className="flex flex-col h-full">
            <header className="text-center mb-8">
              <h2 className={`text-3xl font-bold uppercase tracking-widest mb-1 ${styles.header}`}>Our Offerings</h2>
              <div className="h-px w-24 bg-current mx-auto opacity-20"></div>
            </header>

            <div className="flex-1 space-y-10">
              {categories.map(cat => (
                <div key={cat} className="space-y-4">
                  <h3 className={`text-xs font-black uppercase tracking-widest text-center ${styles.accent} opacity-80`}>{cat}</h3>
                  <div className="space-y-6">
                    {items.filter(i => i.category === cat).map(item => (
                      <div key={item.id} className="group">
                        <div className="flex items-baseline justify-between gap-4 mb-1">
                          <h4 className="font-bold text-lg leading-tight uppercase tracking-wide">{item.name}</h4>
                          <div className="flex-1 border-b border-dotted border-current opacity-20"></div>
                          <span className="font-bold text-lg">{item.price ? `$${item.price}` : '--'}</span>
                        </div>
                        <div className="flex gap-4 items-start">
                          {item.imageUrl && (
                            <img src={item.imageUrl} className="w-16 h-16 rounded object-cover border border-stone-200 mt-1" alt={item.name} />
                          )}
                          <p className="text-sm opacity-70 leading-relaxed italic">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <footer className="mt-12 text-center pt-6 border-t border-current border-opacity-10">
               <p className="text-[10px] uppercase tracking-widest opacity-60">Consuming raw or undercooked meats may increase risk of foodborne illness.</p>
               <p className="text-xs mt-2 font-bold">{business.name}</p>
            </footer>
          </div>
        </div>
        <p className="text-center text-stone-400 text-xs mt-4 no-print">Menu Items (Side B)</p>
      </div>
    </div>
  );
};

export default MenuPreview;
