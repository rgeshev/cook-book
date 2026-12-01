import { useContext } from 'react';
import { View } from 'react-native';
import { Appbar, BottomNavigation } from 'react-native-paper';
import { colors } from '../theme';
import { RecipeContext } from '../contexts/RecipeContext';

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
  const { switchMode, mode } = useContext(RecipeContext);

  return (
    <View>
      <Appbar style={{ backgroundColor: colors.card, justifyContent: 'space-around' }}>
        <Appbar.Action
          color={mode === 'view' ? 'green' : colors.textMuted}
          icon="view-list"
          onPress={() => switchMode('view')}
        />
        <Appbar.Action
          color={mode === 'edit' ? '#5B8DEF' : colors.textMuted}
          icon="pencil"
          onPress={() => switchMode('edit')}
        />
        <Appbar.Action
          color={mode === 'delete' ? 'red' : colors.textMuted}
          icon="delete"
          onPress={() => switchMode('delete')}
        />
      </Appbar>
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
    </View>
  );
}
