import React from 'react';

const FormSubtitle = ({ children }) => (
  <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
    <div className="w-1.5 h-9 bg-gradient-to-b from-emerald-500 to-purple-600 rounded-full" />
    {children}
  </h2>
);

export default FormSubtitle;
