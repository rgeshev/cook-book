import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { RecipeProvider } from '../contexts/RecipeContext';
import { colors } from '../theme';

const stackOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: colors.background },
};

export default function RootLayout() {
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
          <StatusBar style="light" />
          <Stack screenOptions={stackOptions}>
            <Stack.Screen name="(app)" />
            <Stack.Screen name="(auth)" />
          </Stack>
        </RecipeProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
