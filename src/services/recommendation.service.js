import { RECOMMENDATION_TYPES } from '../constants/recommendationTypes';

// getRecommendations.js
const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  },
  products,
) => {
  /**
   * Crie aqui a lógica para retornar os produtos recomendados.
   */
  const filteredProducts = products.filter((product) => {
    const productFeaturesSet = new Set(product.features);
    const selectedFeaturesSet = new Set(formData.selectedFeatures);
    const featuresIntersectionSet =
      productFeaturesSet.intersection(selectedFeaturesSet);

    const productPreferencesSet = new Set(product.preferences);
    const selectedPreferencesSet = new Set(formData.selectedPreferences);
    const preferencesIntersectionSet = productPreferencesSet.intersection(
      selectedPreferencesSet,
    );
    return (
      featuresIntersectionSet.size > 0 || preferencesIntersectionSet.size > 0
    );
  });
  if (
    filteredProducts.length > 1 &&
    formData.selectedRecommendationType === RECOMMENDATION_TYPES.SINGLE_PRODUCT
  ) {
    return filteredProducts.reverse().slice(0, -1);
  }
  return filteredProducts;
};

export default { getRecommendations };
