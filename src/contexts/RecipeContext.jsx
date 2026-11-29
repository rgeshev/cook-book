import { createContext, useState } from 'react';
import data from '../../data.json';

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
    const [recipes, setRecipes] = useState(data.recipes);
    const [selectedCuisine, setSelectedCuisine] = useState(null);

    const addRecipe = (recipe) => {
        const nextId = recipes.reduce((max, item) => Math.max(max, item.id), 0) + 1;
        setRecipes((current) => [{ ...recipe, id: nextId }, ...current]);
    };

    const visibleRecipes = selectedCuisine
        ? recipes.filter((recipe) => recipe.cuisine.includes(selectedCuisine))
        : recipes;

    const values = {
        recipes: visibleRecipes,
        selectedCuisine,
        setSelectedCuisine,
        addRecipe,
    };

    return (
        <RecipeContext.Provider value={values}>
            {children}
        </RecipeContext.Provider>
    );
};
