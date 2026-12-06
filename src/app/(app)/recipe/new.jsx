import { useContext } from 'react';
import { router } from 'expo-router';
import { RecipeContext } from '../../../contexts/RecipeContext';
import RecipeForm from '../../../components/RecipeForm';

export default function NewRecipeScreen() {
  const { addRecipe } = useContext(RecipeContext);

  const save = async (data) => {
    const created = await addRecipe(data);
    router.replace({
      pathname: '/recipe/[id]',
      params: { id: String(created.id) },
    });
  };

  return <RecipeForm heading="Add recipe" onSubmit={save} />;
}
