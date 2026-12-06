import { useContext } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { RecipeContext } from '../../../../contexts/RecipeContext';
import RecipeForm from '../../../../components/RecipeForm';
import MissingRecipe from '../../../../components/MissingRecipe';
import DataStatus from '../../../../components/DataStatus';

export default function EditRecipeScreen() {
  const { id } = useLocalSearchParams();
  const { getRecipeById, updateRecipe, isLoading, error, refreshRecipes } =
    useContext(RecipeContext);
  const recipe = getRecipeById(id);

  if (isLoading && !recipe) {
    return <DataStatus isLoading loadingLabel="Loading recipe…" />;
  }

  if (error && !recipe) {
    return <DataStatus error={error} onRetry={refreshRecipes} />;
  }

  if (!recipe) {
    return <MissingRecipe />;
  }

  const save = async (data) => {
    await updateRecipe(id, data);
    router.back();
  };

  return <RecipeForm heading="Edit recipe" initialRecipe={recipe} onSubmit={save} />;
}
