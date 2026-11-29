import { View, StatusBar } from 'react-native';
import RecipeDetails from './components/RecipeDetails';
import { useContext, useState } from 'react';
import { useFonts } from 'expo-font';
import { RecipeProvider, RecipeContext } from './contexts/RecipeContext';
import { colors } from './theme';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import RecipeList from './components/RecipeList';
import TopBar from './components/TopBar';
import BottomBar from './components/BottomBar';
import PlaceholderScreen from './components/PlaceholderScreen';
import AddRecipeModal from './components/AddRecipeModal';

const tabTitles = ['Cook Book', 'Favorites', 'Profile'];

function AppContent() {
  const { addRecipe } = useContext(RecipeContext);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [tabIndex, setTabIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);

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

  const topTitle = selectedRecipe ? selectedRecipe.title : tabTitles[tabIndex];

  return (
    <View style={{ backgroundColor: colors.background,  flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <TopBar
        title={topTitle}
        onBack={selectedRecipe ? backHandler : undefined}
        onAdd={() => setModalVisible(true)}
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
      <AddRecipeModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={addRecipe}
      />
    </View>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    ...MaterialCommunityIcons.font,
  });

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
      <AppContent />
    </RecipeProvider>
    </PaperProvider>
    </SafeAreaProvider>
  );
}

