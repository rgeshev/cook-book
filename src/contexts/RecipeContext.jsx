import { createContext, useCallback, useEffect, useState } from 'react';
import {
  createRecipe,
  deleteRecipe as deleteRecipeRequest,
  fetchRecipes,
  patchRecipe,
  updateRecipe as updateRecipeRequest,
} from '../api/recipesApi';

export const RecipeContext = createContext({
  recipes: [],
  allRecipes: [],
  selectedCuisine: null,
  setSelectedCuisine: () => {},
  addRecipe: async () => null,
  updateRecipe: async () => {},
  toggleFavorite: async () => {},
  deleteRecipe: async () => {},
  getRecipeById: () => null,
  refreshRecipes: async () => {},
  isLoading: true,
  isRefreshing: false,
  error: null,
  mode: 'view',
  /**
   * @param {"view"|"edit"|"delete"} mode
   */
  switchMode: (mode = 'view') => {},
});

function toErrorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState([]);
  const [selectedCuisine, setSelectedCuisine] = useState(null);
  const [mode, setMode] = useState('view');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadRecipes = useCallback(async ({ silent = false } = {}) => {
    if (silent) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    try {
      const nextRecipes = await fetchRecipes();
      setRecipes(nextRecipes);
      setError(null);
    } catch (loadError) {
      setError(toErrorMessage(loadError, 'Could not load recipes.'));
      if (!silent) {
        setRecipes([]);
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  const refreshRecipes = useCallback(() => loadRecipes({ silent: true }), [loadRecipes]);

  const addRecipe = async (recipe) => {
    const created = await createRecipe(recipe);

    if (!created) {
      throw new Error('The server did not return the new recipe.');
    }

    setRecipes((prevRecipes) => [created, ...prevRecipes]);
    setError(null);
    return created;
  };

  const updateRecipe = async (id, recipe) => {
    const current = recipes.find((item) => String(item.id) === String(id));
    const updated = await updateRecipeRequest(id, {
      ...current,
      ...recipe,
    });

    if (!updated) {
      throw new Error('The server did not return the updated recipe.');
    }

    setRecipes((prevRecipes) =>
      prevRecipes.map((item) => (String(item.id) === String(id) ? updated : item))
    );
    setError(null);
    return updated;
  };

  const toggleFavorite = async (id) => {
    const current = recipes.find((item) => String(item.id) === String(id));

    if (!current) {
      return;
    }

    const nextFavorite = !current.favorite;
    setRecipes((prevRecipes) =>
      prevRecipes.map((item) =>
        String(item.id) === String(id) ? { ...item, favorite: nextFavorite } : item
      )
    );

    try {
      const updated = await patchRecipe(id, { favorite: nextFavorite });
      if (updated) {
        setRecipes((prevRecipes) =>
          prevRecipes.map((item) => (String(item.id) === String(id) ? updated : item))
        );
      }
    } catch (toggleError) {
      setRecipes((prevRecipes) =>
        prevRecipes.map((item) =>
          String(item.id) === String(id) ? { ...item, favorite: current.favorite } : item
        )
      );
      throw toggleError;
    }
  };

  const deleteRecipe = async (id) => {
    await deleteRecipeRequest(id);
    setRecipes((prevRecipes) =>
      prevRecipes.filter((recipe) => String(recipe.id) !== String(id))
    );
    setError(null);
  };

  const getRecipeById = (id) => {
    if (id == null) {
      return null;
    }

    return recipes.find((recipe) => String(recipe.id) === String(id)) ?? null;
  };

  const switchMode = (newMode = 'view') => {
    const validModes = ['view', 'edit', 'delete'];

    if (!validModes.includes(newMode)) {
      return;
    }

    setMode(newMode === mode ? 'view' : newMode);
  };

  const visibleRecipes = selectedCuisine
    ? recipes.filter((recipe) => String(recipe.cuisine).includes(selectedCuisine))
    : recipes;

  const value = {
    recipes: visibleRecipes,
    allRecipes: recipes,
    selectedCuisine,
    setSelectedCuisine,
    addRecipe,
    updateRecipe,
    toggleFavorite,
    deleteRecipe,
    getRecipeById,
    refreshRecipes,
    isLoading,
    isRefreshing,
    error,
    mode,
    switchMode,
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
}
