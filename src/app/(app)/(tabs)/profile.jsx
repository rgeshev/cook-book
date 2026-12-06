import { useContext } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { Link, router } from 'expo-router';
import { RecipeContext } from '../../../contexts/RecipeContext';
import { colors } from '../../../theme';

export default function ProfileScreen() {
  const { allRecipes } = useContext(RecipeContext);
  const chefs = [...new Set(allRecipes.map((recipe) => recipe.chef).filter(Boolean))];

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Your kitchen</Text>
      <Text style={styles.subtitle}>
        Sign in to save your session. Chefs below open a dynamic profile screen.
      </Text>

      <View style={styles.actions}>
        <Button
          mode="contained"
          onPress={() => router.push('/login')}
          buttonColor={colors.accent}
          textColor={colors.background}
        >
          Sign in
        </Button>
        <Button
          mode="outlined"
          onPress={() => router.push('/register')}
          textColor={colors.accent}
        >
          Create account
        </Button>
      </View>

      <Text style={styles.section}>Chefs</Text>
      {chefs.map((chef) => (
        <Link
          key={chef}
          href={{ pathname: '/users/[userId]', params: { userId: chef } }}
          asChild
        >
          <Pressable style={styles.chefRow}>
            <Text style={styles.chefName}>{chef}</Text>
            <Text style={styles.chefHint}>View profile</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    marginTop: 8,
    marginBottom: 20,
  },
  actions: {
    gap: 10,
    marginBottom: 28,
  },
  section: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  chefRow: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  chefName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  chefHint: {
    color: colors.accent,
    fontSize: 13,
    marginTop: 4,
  },
});
