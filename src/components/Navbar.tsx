import React from 'react';


export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-red-950 via-red-900 to-red-950 border-b border-red-900/50 shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-center">
        <div className="flex items-center gap-2.5">
          {/* <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
            <Smartphone className="w-4 h-4 text-amber-300" />
          </div> */}
          <div className="flex items-center font-display text-lg tracking-tight">
            <span className="font-extrabold text-white">DAN</span>
            <span className="font-extrabold text-amber-400">CELL</span>
            <span className="text-xs font-light tracking-widest text-slate-200 uppercase ml-1 opacity-90">OFFICIAL</span>
          </div>
        </div>
      </div>
    </header>
  );
};
