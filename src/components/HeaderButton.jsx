import { Pressable } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { colors } from '../theme';

export function HeaderIconButton({ name, onPress }) {
  return (
    <Pressable onPress={onPress} hitSlop={12} style={{ paddingHorizontal: 8 }}>
      <MaterialCommunityIcons name={name} size={24} color={colors.text} />
    </Pressable>
  );
}

export function HeaderBackButton() {
  return (
    <HeaderIconButton
      name="arrow-left"
      onPress={() => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace('/');
        }
      }}
    />
  );
}
