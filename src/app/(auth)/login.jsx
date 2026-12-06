import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { Link } from 'expo-router';
import { DEMO_ACCOUNT, useAuth } from '../../contexts/AuthContext';
import { colors } from '../../theme';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
    } catch (nextError) {
      setError(nextError.message ?? 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to continue to Cook Book.</Text>

        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          autoCapitalize="none"
          autoComplete="email"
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
          autoComplete="password"
          style={styles.input}
          textColor={colors.text}
          outlineColor={colors.border}
          activeOutlineColor={colors.accent}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button
          mode="contained"
          onPress={submit}
          loading={submitting}
          disabled={submitting}
          buttonColor={colors.accent}
          textColor={colors.background}
          style={styles.button}
        >
          Sign in
        </Button>

        <Link href="/register" style={styles.link}>
          Need an account? Create one
        </Link>

        <Text style={styles.hint}>
          Demo account: {DEMO_ACCOUNT.email} / {DEMO_ACCOUNT.password}
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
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
  error: {
    color: colors.favorite,
    marginBottom: 8,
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
  hint: {
    color: colors.textMuted,
    marginTop: 24,
    fontSize: 13,
    textAlign: 'center',
  },
});
