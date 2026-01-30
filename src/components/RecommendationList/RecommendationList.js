import React from 'react';
import RecommendationItem from './RecommendationItem';

function RecommendationList({ recommendations }) {
  return (
    <div
      id="results"
      className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 lg:p-10 shadow-2xl min-h-[400px] flex flex-col relative overflow-hidden group hover:-translate-y-2 transition-all duration-500 animate-fade-in-up animation-delay-200"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
      {recommendations.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
          <div className="text-7xl mb-4 opacity-50">🎯</div>
          <p className="text-lg font-semibold">
            Suas recomendações aparecerão aqui
          </p>
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-1.5 h-9 bg-gradient-to-b from-purple-500 to-blue-600 rounded-full" />
            Recomendações
          </h2>
          <ul className="flex flex-col gap-4">
            {recommendations.map((recommendation, index) => (
              <RecommendationItem
                key={index}
                name={recommendation.name}
                category={recommendation.category}
                features={recommendation.features}
                preferences={recommendation.preferences}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RecommendationList;
