import { createContext, useState } from 'react';
import uuid from 'react-native-uuid';
import data from '../../data.json';

export const RecipeContext = createContext({
    recipes: [],
    allRecipes: [],
    selectedCuisine: null,
    setSelectedCuisine: () => {},
    addRecipe: (recipe) => {},
    updateRecipe: (id, recipe) => {},
    toggleFavorite: (id) => {},
    deleteRecipe: (id) => {},
    getRecipeById: (id) => null,
    mode: 'view',
    /**
     * @param {"view"|"edit"|"delete"} mode
     */
    switchMode: (mode = 'view') => {},
});

export function RecipeProvider({ children }) {
    const [recipes, setRecipes] = useState(data.recipes);
    const [selectedCuisine, setSelectedCuisine] = useState(null);
    const [mode, setMode] = useState('view');

    const toggleFavorite = (id) => {
        setRecipes((prevRecipes) =>
            prevRecipes.map((recipe) =>
                recipe.id === id ? { ...recipe, favorite: !recipe.favorite } : recipe
            )
        );
    };

    const addRecipe = (recipe) => {
        const newRecipe = {
            ...recipe,
            id: uuid.v4(),
            favorite: false,
        };

        setRecipes((prevRecipes) => [newRecipe, ...prevRecipes]);
        return newRecipe;
    };

    const updateRecipe = (id, recipe) => {
        setRecipes((prevRecipes) =>
            prevRecipes.map((item) =>
                String(item.id) === String(id) ? { ...item, ...recipe } : item
            )
        );
    };

    const deleteRecipe = (id) => {
        setRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== id));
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
        ? recipes.filter((recipe) => recipe.cuisine.includes(selectedCuisine))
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
        mode,
        switchMode,
    };

    return (
        <RecipeContext.Provider value={value}>
            {children}
        </RecipeContext.Provider>
    );
}
