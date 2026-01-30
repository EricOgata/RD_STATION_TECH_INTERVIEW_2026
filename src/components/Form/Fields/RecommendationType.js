import Checkbox from '../../shared/Checkbox';
import { RECOMMENDATION_TYPES } from '../../../constants/recommendationTypes';
import FormSubtitle from '../../shared/FormSubtitle';

function RecommendationType({ onRecommendationTypeChange, selectedType }) {
  return (
    <div className="mb-4">
      <FormSubtitle>Tipo de Recomendação:</FormSubtitle>
      <div className="flex items-center gap-4">
        <Checkbox
          type="radio"
          name="recommendationType"
          value={RECOMMENDATION_TYPES.SINGLE_PRODUCT}
          onChange={() =>
            onRecommendationTypeChange(RECOMMENDATION_TYPES.SINGLE_PRODUCT)
          }
          className="mr-2"
        >
          Produto Único
        </Checkbox>
        <Checkbox
          type="radio"
          name="recommendationType"
          value={RECOMMENDATION_TYPES.MULTIPLE_PRODUCTS}
          onChange={() =>
            onRecommendationTypeChange(RECOMMENDATION_TYPES.MULTIPLE_PRODUCTS)
          }
          className="mr-2"
        >
          Múltiplos Produtos
        </Checkbox>
      </div>
    </div>
  );
}

export default RecommendationType;
