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

export default function App() {
  const [fontsLoaded] = useFonts({
    ...MaterialCommunityIcons.font,
  });
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const selectRecipeHandler = (recipe) => {
    setSelectedRecipe(recipe);
  }

  const backHandler = () => {
    setSelectedRecipe(null)
  }

  if (!fontsLoaded) {
    return null;
  }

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
        title={selectedRecipe ? selectedRecipe.title : 'Cook Book'}
        onBack={selectedRecipe ? backHandler : undefined}
      />

      {selectedRecipe
      ?  <RecipeDetails recipe={selectedRecipe} />
      : <RecipeList onSelect={selectRecipeHandler}/> 
      }
      
    </View>
    </RecipeProvider>
    </PaperProvider>
    </SafeAreaProvider>
  );
}

