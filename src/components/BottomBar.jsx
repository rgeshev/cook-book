import { BottomNavigation } from 'react-native-paper';
import { colors } from '../theme';

const routes = [
  {
    key: 'recipes',
    title: 'Recipes',
    focusedIcon: 'book-open-variant',
    unfocusedIcon: 'book-open-page-variant-outline',
  },
  {
    key: 'favorites',
    title: 'Favorites',
    focusedIcon: 'heart',
    unfocusedIcon: 'heart-outline',
  },
  {
    key: 'profile',
    title: 'Profile',
    focusedIcon: 'account',
    unfocusedIcon: 'account-outline',
  },
];

export default function BottomBar({ index, onIndexChange }) {
  return (
    <BottomNavigation.Bar
      navigationState={{ index, routes }}
      onTabPress={({ route }) => {
        const newIndex = routes.findIndex((item) => item.key === route.key);
        if (newIndex !== -1) {
          onIndexChange(newIndex);
        }
      }}
      style={{ backgroundColor: colors.card }}
      activeColor={colors.accent}
      inactiveColor={colors.textMuted}
    />
  );
}
