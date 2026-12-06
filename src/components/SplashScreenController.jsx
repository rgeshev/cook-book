import { SplashScreen } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';

export default function SplashScreenController({ fontsLoaded }) {
  const { isLoading } = useAuth();

  if (!isLoading && fontsLoaded) {
    SplashScreen.hide();
  }

  return null;
}
