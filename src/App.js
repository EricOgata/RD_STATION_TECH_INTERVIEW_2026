import { useCallback } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';
import useProducts from './hooks/useProducts';
import useRecommendations from './hooks/useRecommendations';

function App() {
  /**
   * Dadas atualizações no formulário, necessário atualizar a lista de recomendações
   */
  const { products } = useProducts();
  const { getRecommendations, recommendations, setRecommendations } =
    useRecommendations(products);
  const submitFormData = useCallback(
    (formData) => {
      const dataRecommendations = getRecommendations(formData);
      setRecommendations(dataRecommendations);
    },
    [getRecommendations, setRecommendations],
  );

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen flex flex-col justify-center items-center p-10">
      <header className="text-center mb-8 animate-fade-in-down">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent tracking-tight">
          Recomendador de Produtos RD Station
        </h1>
      </header>
      <div className="p-8 rounded-lg shadow-md w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="lg:col-span-2 bg-gradient-to-br from-emerald-500/15 via-purple-500/10 to-blue-500/15 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border-2 border-emerald-500/30 shadow-2xl shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-2 group animate-fade-in">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl -z-10" />
          <p className="text-white/90 text-base lg:text-lg leading-relaxed text-center max-w-4xl mx-auto">
            Bem-vindo ao{' '}
            <strong className="text-emerald-400 font-semibold">
              Recomendador de Produtos RD Station
            </strong>
            . Aqui você pode encontrar uma variedade de produtos da RD Station,
            cada um projetado para atender às necessidades específicas do seu
            negócio. De{' '}
            <strong className="text-emerald-400 font-semibold">
              CRM a Marketing
            </strong>
            , de{' '}
            <strong className="text-emerald-400 font-semibold">
              Conversas a Inteligência Artificial
            </strong>
            , temos uma solução para ajudar você a alcançar seus objetivos. Use
            o formulário abaixo para selecionar suas preferências e
            funcionalidades desejadas e receba recomendações personalizadas de
            produtos que melhor atendam às suas necessidades.
          </p>
        </div>
        <div className="flex flex-col gap-8 col-span-2">
          <Form products={products} submitFormData={submitFormData} />
          <RecommendationList recommendations={recommendations} />
        </div>
      </div>
    </div>
  );
}

export default App;
