import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { Link, router } from 'expo-router';
import { colors } from '../../theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to continue to Cook Book.</Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
        textColor={colors.text}
        outlineColor={colors.border}
        activeOutlineColor={colors.accent}
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        mode="outlined"
        secureTextEntry
        style={styles.input}
        textColor={colors.text}
        outlineColor={colors.border}
        activeOutlineColor={colors.accent}
      />

      <Button
        mode="contained"
        onPress={() => router.replace('/')}
        buttonColor={colors.accent}
        textColor={colors.background}
        style={styles.button}
      >
        Sign in
      </Button>

      <Link href="/register" style={styles.link}>
        Need an account? Create one
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 12,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    marginTop: 8,
    marginBottom: 24,
  },
  input: {
    marginBottom: 12,
    backgroundColor: colors.background,
  },
  button: {
    marginTop: 8,
  },
  link: {
    color: colors.accent,
    marginTop: 20,
    fontSize: 15,
    textAlign: 'center',
  },
});
