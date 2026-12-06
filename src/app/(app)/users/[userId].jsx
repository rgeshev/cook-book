import { useContext, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { RecipeContext } from '../../../contexts/RecipeContext';
import RecipeCard from '../../../components/RecipeCard';
import DataStatus from '../../../components/DataStatus';
import { colors } from '../../../theme';

export default function UserProfileScreen() {
  const { userId } = useLocalSearchParams();
  const { allRecipes, isLoading, error, refreshRecipes } = useContext(RecipeContext);
  const navigation = useNavigation();
  const chefRecipes = allRecipes.filter((recipe) => recipe.chef === userId);

  useEffect(() => {
    navigation.setOptions({ title: userId ? String(userId) : 'Chef' });
  }, [navigation, userId]);

  if (isLoading && allRecipes.length === 0) {
    return <DataStatus isLoading />;
  }

  if (error && allRecipes.length === 0) {
    return <DataStatus error={error} onRetry={refreshRecipes} />;
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>Chef profile</Text>
      <Text style={styles.title}>{userId}</Text>
      <Text style={styles.subtitle}>
        {chefRecipes.length} {chefRecipes.length === 1 ? 'recipe' : 'recipes'} in this cookbook
      </Text>

      {chefRecipes.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.empty}>No recipes found for this chef.</Text>
        </View>
      ) : (
        chefRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            {...recipe}
            iconName="chevron-right"
            onSelect={() =>
              router.push({
                pathname: '/recipe/[id]',
                params: { id: String(recipe.id) },
              })
            }
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  kicker: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 6,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    marginTop: 6,
    marginBottom: 20,
  },
  emptyBox: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
  },
  empty: {
    color: colors.textMuted,
    fontSize: 15,
  },
});
