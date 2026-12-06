import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { colors } from '../theme';

export default function DataStatus({
  isLoading,
  error,
  onRetry,
  loadingLabel = 'Loading recipes…',
}) {
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loading}>{loadingLabel}</Text>
      </View>
    );
  }

  if (!error) {
    return null;
  }

  return (
    <View style={styles.center}>
      <Text style={styles.title}>Could not load recipes</Text>
      <Text style={styles.subtitle}>{error}</Text>
      {onRetry ? (
        <Button
          mode="contained"
          onPress={onRetry}
          buttonColor={colors.accent}
          textColor={colors.background}
          style={styles.button}
        >
          Try again
        </Button>
      ) : null}
    </View>
  );
}

export function ErrorBanner({ message, onRetry }) {
  if (!message) {
    return null;
  }

  return (
    <View style={styles.banner}>
      <Text style={styles.bannerText}>{message}</Text>
      {onRetry ? (
        <Button onPress={onRetry} textColor={colors.accent} compact>
          Retry
        </Button>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  loading: {
    color: colors.textMuted,
    marginTop: 12,
    fontSize: 15,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    marginTop: 8,
    marginBottom: 16,
    textAlign: 'center',
  },
  button: {
    marginTop: 4,
  },
  banner: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.favorite,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  bannerText: {
    color: colors.text,
    flex: 1,
    fontSize: 13,
  },
});
