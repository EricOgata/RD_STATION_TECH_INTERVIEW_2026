import React from 'react';

function SubmitButton({ text }) {
  return (
    <button
      type="submit"
      className="w-full py-5 px-8 text-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group/btn"
    >
      <span className="relative z-10">{text}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-emerald-700 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
    </button>
  );
}

export default SubmitButton;
