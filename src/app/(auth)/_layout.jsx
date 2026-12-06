import { Stack, router } from 'expo-router';
import { colors } from '../../theme';
import { HeaderIconButton } from '../../components/HeaderButton';

export const unstable_settings = {
  anchor: 'login',
};

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text, fontWeight: 'bold' },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="login"
        options={{ title: 'Sign in', headerBackVisible: false }}
      />
      <Stack.Screen
        name="register"
        options={{
          title: 'Create account',
          headerLeft: () => (
            <HeaderIconButton name="arrow-left" onPress={() => router.replace('/login')} />
          ),
        }}
      />
    </Stack>
  );
}
