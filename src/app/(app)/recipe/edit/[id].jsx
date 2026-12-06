import { useContext } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { RecipeContext } from '../../../../contexts/RecipeContext';
import RecipeForm from '../../../../components/RecipeForm';
import MissingRecipe from '../../../../components/MissingRecipe';

export default function EditRecipeScreen() {
  const { id } = useLocalSearchParams();
  const { getRecipeById, updateRecipe } = useContext(RecipeContext);
  const recipe = getRecipeById(id);

  if (!recipe) {
    return <MissingRecipe />;
  }

  const save = (data) => {
    updateRecipe(id, data);
    router.back();
  };

  return <RecipeForm heading="Edit recipe" initialRecipe={recipe} onSubmit={save} />;
}
