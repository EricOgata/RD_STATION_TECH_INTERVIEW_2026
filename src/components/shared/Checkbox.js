import React from 'react';

function Checkbox({ children, ...props }) {
  return (
    <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-slate-200 bg-slate-50 hover:bg-emerald-50 transition-all duration-300 cursor-pointer group/item hover:translate-x-1">
      <input
        type="checkbox"
        className="mt-0.5 w-6 h-6 rounded-md border-2 border-slate-300 text-emerald-500 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-0 transition-all cursor-pointer"
        {...props}
      />
      <span className="text-slate-700 text-sm leading-relaxed flex-1">
        {children}
      </span>
    </label>
  );
}

export default Checkbox;
