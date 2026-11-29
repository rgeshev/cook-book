import { View, StatusBar } from 'react-native';
import RecipeDetails from './components/RecipeDetails';
import { useState } from 'react';
import { useFonts } from 'expo-font';
import { RecipeProvider } from './contexts/RecipeContext';
import { colors } from './theme';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import RecipeList from './components/RecipeList';
import TopBar from './components/TopBar';
import BottomBar from './components/BottomBar';
import PlaceholderScreen from './components/PlaceholderScreen';

const tabTitles = ['Cook Book', 'Favorites', 'Profile'];

export default function App() {
  const [fontsLoaded] = useFonts({
    ...MaterialCommunityIcons.font,
  });
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [tabIndex, setTabIndex] = useState(0);

  const selectRecipeHandler = (recipe) => {
    setSelectedRecipe(recipe);
  }

  const backHandler = () => {
    setSelectedRecipe(null)
  }

  const tabChangeHandler = (index) => {
    setTabIndex(index);
    setSelectedRecipe(null);
  }

  if (!fontsLoaded) {
    return null;
  }

  const topTitle = selectedRecipe ? selectedRecipe.title : tabTitles[tabIndex];

  return (
    <SafeAreaProvider>
    <PaperProvider
      settings={{
        icon: ({ name, color, size }) => (
          <MaterialCommunityIcons name={name} color={color} size={size} />
        ),
      }}
    >
    <RecipeProvider>
    <View style={{ backgroundColor: colors.background,  flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <TopBar
        title={topTitle}
        onBack={selectedRecipe ? backHandler : undefined}
      />

      <View style={{ flex: 1 }}>
        {tabIndex === 0 && (
          selectedRecipe
            ? <RecipeDetails recipe={selectedRecipe} />
            : <RecipeList onSelect={selectRecipeHandler} />
        )}
        {tabIndex === 1 && <PlaceholderScreen title="Favorites" />}
        {tabIndex === 2 && <PlaceholderScreen title="Profile" />}
      </View>

      <BottomBar index={tabIndex} onIndexChange={tabChangeHandler} />
    </View>
    </RecipeProvider>
    </PaperProvider>
    </SafeAreaProvider>
  );
}

