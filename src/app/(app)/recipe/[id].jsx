import { useContext, useEffect } from 'react';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { RecipeContext } from '../../../contexts/RecipeContext';
import RecipeDetails from '../../../components/RecipeDetails';
import MissingRecipe from '../../../components/MissingRecipe';
import DataStatus from '../../../components/DataStatus';
import { HeaderIconButton } from '../../../components/HeaderButton';

export default function RecipeDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { getRecipeById, isLoading, error, refreshRecipes } = useContext(RecipeContext);
  const navigation = useNavigation();
  const recipe = getRecipeById(id);

  useEffect(() => {
    if (!recipe) {
      return;
    }

    navigation.setOptions({
      title: recipe.title,
      headerRight: () => (
        <HeaderIconButton
          name="pencil"
          onPress={() =>
            router.push({
              pathname: '/recipe/edit/[id]',
              params: { id: String(recipe.id) },
            })
          }
        />
      ),
    });
  }, [navigation, recipe]);

  if (isLoading && !recipe) {
    return <DataStatus isLoading loadingLabel="Loading recipe…" />;
  }

  if (error && !recipe) {
    return <DataStatus error={error} onRetry={refreshRecipes} />;
  }

  if (!recipe) {
    return <MissingRecipe />;
  }

  return <RecipeDetails recipe={recipe} />;
}
