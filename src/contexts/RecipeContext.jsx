import { createContext, useState } from 'react';
import uuid from 'react-native-uuid';
import data from '../../data.json';

export const RecipeContext = createContext({
    recipes: [],
    selectedCuisine: null,
    setSelectedCuisine: () => {},
    showCreateRecipe: false,
    handleDismiss: () => {},
    openCreateRecipeHandler: () => {},
    addRecipe: (recipe) => {},
    toggleFavorite: (id) => {},
    deleteRecipe: (id) => {},
    mode: 'view',
    /**
     * @param {"view"|"edit"|"delete"} mode
     */
    switchMode: (mode = 'view') => {},
    editRecipe: (id) => {},
    selectedRecipe: null,
});

export function RecipeProvider({ children }) {
    const [recipes, setRecipes] = useState(data.recipes);
    const [selectedCuisine, setSelectedCuisine] = useState(null);
    const [showCreateRecipe, setShowCreateRecipe] = useState(false);
    const [mode, setMode] = useState('view');
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    const handleDismiss = () => {
        setShowCreateRecipe(false);
        setSelectedRecipe(null);
    };

    const openCreateRecipeHandler = () => {
        setSelectedRecipe(null);
        setShowCreateRecipe(true);
    };

    const toggleFavorite = (id) => {
        setRecipes((prevRecipes) =>
            prevRecipes.map((recipe) =>
                recipe.id === id ? { ...recipe, favorite: !recipe.favorite } : recipe
            )
        );
    };

    const addRecipe = (recipe) => {
        if (selectedRecipe) {
            setRecipes((prevRecipes) =>
                prevRecipes.map((item) =>
                    item.id === selectedRecipe.id ? { ...item, ...recipe } : item
                )
            );
            setSelectedRecipe(null);
            return;
        }

        const newRecipe = {
            ...recipe,
            id: uuid.v4(),
            favorite: false,
        };

        setRecipes((prevRecipes) => [newRecipe, ...prevRecipes]);
    };

    const deleteRecipe = (id) => {
        setRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== id));
    };

    const editRecipe = (id) => {
        setSelectedRecipe(recipes.find((recipe) => recipe.id === id));
        setShowCreateRecipe(true);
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
        selectedCuisine,
        setSelectedCuisine,
        showCreateRecipe,
        handleDismiss,
        openCreateRecipeHandler,
        addRecipe,
        toggleFavorite,
        deleteRecipe,
        mode,
        switchMode,
        editRecipe,
        selectedRecipe,
    };

    return (
        <RecipeContext.Provider value={value}>
            {children}
        </RecipeContext.Provider>
    );
}
