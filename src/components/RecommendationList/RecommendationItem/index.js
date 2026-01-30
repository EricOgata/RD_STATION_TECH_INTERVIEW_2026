import React, { useState } from 'react';

const RecommendationItem = ({ name, category, features, preferences }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <li
      onClick={() => setIsOpen((prev) => !prev)}
      className="cursor-pointer bg-gradient-to-br from-emerald-50 to-white/50 p-6 rounded-2xl border-l-4 border-emerald-500 shadow-md hover:shadow-lg transition-all duration-300 animate-slide-in-right"
    >
      <h3 className="text-xl font-bold text-slate-900 mb-4">{name}</h3>
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px]' : 'max-h-0'}`}
      >
        <div className="mb-4">
          <p className="text-sm font-semibold text-slate-600 mb-1">
            Categoria: <span className="text-slate-800">{category}</span>
          </p>
        </div>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-700 mb-2">
            Funcionalidades:
          </h3>
          <ul className="space-y-1.5 ml-1">
            {features.map((feature, index) => (
              <li
                key={index}
                className="text-sm text-slate-600 leading-relaxed flex items-start gap-2"
              >
                <span className="text-emerald-500 mt-1 flex-shrink-0">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-700 mb-2">
            Preferências:
          </h3>
          <ul className="space-y-1.5 ml-1">
            {preferences.map((preference, index) => (
              <li
                key={index}
                className="text-sm text-slate-600 leading-relaxed flex items-start gap-2"
              >
                <span className="text-emerald-500 mt-1 flex-shrink-0">•</span>
                <span>{preference}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
};

export default RecommendationItem;
