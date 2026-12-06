import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { RecipeProvider } from '../contexts/RecipeContext';
import SplashScreenController from '../components/SplashScreenController';
import { colors } from '../theme';

SplashScreen.preventAutoHideAsync();

const stackOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: colors.background },
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    ...MaterialCommunityIcons.font,
  });

  return (
    <SafeAreaProvider>
      <PaperProvider
        settings={{
          icon: ({ name, color, size }) => (
            <MaterialCommunityIcons name={name} color={color} size={size} />
          ),
        }}
      >
        <AuthProvider>
          <SplashScreenController fontsLoaded={fontsLoaded} />
          {fontsLoaded ? (
            <RecipeProvider>
              <StatusBar style="light" />
              <RootNavigator />
            </RecipeProvider>
          ) : null}
        </AuthProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

function RootNavigator() {
  const { token } = useAuth();
  const isLoggedIn = Boolean(token);

  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Protected guard={isLoggedIn} redirectTo="/login">
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!isLoggedIn} redirectTo="/">
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
