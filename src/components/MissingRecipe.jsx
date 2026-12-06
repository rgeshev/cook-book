import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { router } from 'expo-router';
import { colors } from '../theme';

export default function MissingRecipe() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recipe not found</Text>
      <Text style={styles.subtitle}>This recipe is missing or was deleted.</Text>
      <Button
        mode="contained"
        onPress={() => router.replace('/')}
        buttonColor={colors.accent}
        textColor={colors.background}
        style={styles.button}
      >
        Back to recipes
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    marginTop: 8,
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    marginTop: 8,
  },
});
