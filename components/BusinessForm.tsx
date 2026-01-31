
import React from 'react';
import { BusinessInfo, MenuTemplate } from '../types';

interface BusinessFormProps {
  info: BusinessInfo;
  template: MenuTemplate;
  onChange: (info: Partial<BusinessInfo>) => void;
  onTemplateChange: (template: MenuTemplate) => void;
}

const BusinessForm: React.FC<BusinessFormProps> = ({ info, template, onChange, onTemplateChange }) => {
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-4">Branding & Identity</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-1">Business Name</label>
            <input 
              type="text" 
              value={info.name} 
              onChange={e => onChange({ name: e.target.value })}
              className="w-full border border-stone-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              placeholder="e.g. Nate's Horrible Cooking"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-1">Tagline / Slogan</label>
            <input 
              type="text" 
              value={info.tagline} 
              onChange={e => onChange({ tagline: e.target.value })}
              className="w-full border border-stone-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              placeholder="e.g. Prolific Flavors"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-500 mb-1">Phone</label>
              <input 
                type="text" 
                value={info.phone} 
                onChange={e => onChange({ phone: e.target.value })}
                className="w-full border border-stone-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 mb-1">Website</label>
              <input 
                type="text" 
                value={info.website} 
                onChange={e => onChange({ website: e.target.value })}
                className="w-full border border-stone-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-1">Address / Location</label>
            <textarea 
              value={info.address} 
              onChange={e => onChange({ address: e.target.value })}
              className="w-full border border-stone-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:outline-none h-20 resize-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-1">Logo / Cover Image</label>
            <div className="flex items-center gap-4">
              <label className="cursor-pointer bg-stone-100 hover:bg-stone-200 px-4 py-2 rounded-lg text-sm font-medium border border-stone-200 transition">
                Upload Image
                <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
              </label>
              {info.logoUrl && (
                <div className="relative w-12 h-12 rounded border border-stone-200 overflow-hidden">
                   <img src={info.logoUrl} className="w-full h-full object-cover" alt="logo" />
                   <button onClick={() => onChange({ logoUrl: undefined })} className="absolute top-0 right-0 bg-red-500 text-white p-0.5 rounded-bl">×</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-stone-100">
        <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-4">Select Template</h3>
        <div className="grid grid-cols-2 gap-3">
          {Object.values(MenuTemplate).map((t) => (
            <button
              key={t}
              onClick={() => onTemplateChange(t)}
              className={`p-3 text-left rounded-xl border-2 transition ${template === t ? 'border-amber-600 bg-amber-50 text-amber-900' : 'border-stone-100 hover:border-stone-200 text-stone-600'}`}
            >
              <div className="font-bold text-sm">{t}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessForm;
