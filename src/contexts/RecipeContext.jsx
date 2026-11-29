import { createContext } from 'react';
import data from '../../data.json';
import { useState } from 'react';

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
    const [selectedCuisine, setSelectedCuisine] = useState(null);

    const values = {
        recipes: selectedCuisine
            ? data.recipes.filter((recipe) => recipe.cuisine.includes(selectedCuisine))
            : data.recipes,
        selectedCuisine,
        setSelectedCuisine,
    };

    return (
        <RecipeContext.Provider value={values}>
            {children}
        </RecipeContext.Provider>
    );
};
