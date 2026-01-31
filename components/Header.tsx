
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 no-print">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xl">N</span>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none">Nate's Menu Prolificator</h1>
            <p className="text-xs text-stone-500">Built for the non-believers</p>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-100">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            AI Engine Ready
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
