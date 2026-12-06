import { useContext } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { Link } from 'expo-router';
import { useAuth } from '../../../contexts/AuthContext';
import { RecipeContext } from '../../../contexts/RecipeContext';
import { colors } from '../../../theme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { allRecipes } = useContext(RecipeContext);
  const chefs = [...new Set(allRecipes.map((recipe) => recipe.chef).filter(Boolean))];

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Your kitchen</Text>
      <Text style={styles.subtitle}>
        Signed in as {user?.name}. Close the app and reopen it to confirm your session stays saved.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.name}</Text>
        <Text style={[styles.label, styles.labelSpaced]}>Email</Text>
        <Text style={styles.value}>{user?.email}</Text>
      </View>

      <Button
        mode="contained"
        onPress={logout}
        buttonColor={colors.favorite}
        textColor={colors.text}
        style={styles.logout}
      >
        Log out
      </Button>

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
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  labelSpaced: {
    marginTop: 14,
  },
  value: {
    color: colors.text,
    fontSize: 16,
    marginTop: 4,
  },
  logout: {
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
