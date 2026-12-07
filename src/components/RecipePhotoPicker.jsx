import { useEffect, useRef, useState } from 'react';
import { Alert, Image, Platform, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '../theme';

const pickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [3, 4],
  quality: 0.3,
  base64: true,
};

// Keep saved photos small enough for the recipe API. Larger picks stay as a local file URI.
const MAX_BASE64_LENGTH = 180_000;

function storedUriFromAsset(asset) {
  if (!asset) {
    return '';
  }

  if (asset.base64 && asset.base64.length <= MAX_BASE64_LENGTH) {
    return `data:image/jpeg;base64,${asset.base64}`;
  }

  return asset.uri ?? '';
}

async function ensurePermission(request, deniedMessage) {
  if (Platform.OS === 'web') {
    return true;
  }

  const permission = await request();

  if (permission.granted) {
    return true;
  }

  Alert.alert(
    'Permission needed',
    permission.canAskAgain
      ? deniedMessage
      : 'Access is turned off. Enable it in your device settings, then try again.'
  );
  return false;
}

export default function RecipePhotoPicker({ imageUrl, onChange }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    let active = true;

    ImagePicker.getPendingResultAsync()
      .then((result) => {
        if (!active || !result || result.canceled || !result.assets?.[0]) {
          return;
        }

        const uri = storedUriFromAsset(result.assets[0]);
        if (uri) {
          onChangeRef.current(uri);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const applyResult = (result) => {
    if (!result || result.canceled) {
      return;
    }

    const uri = storedUriFromAsset(result.assets?.[0]);
    if (!uri) {
      setMessage('Could not read that photo. Try another one.');
      return;
    }

    setMessage('');
    onChange(uri);
  };

  const takePhoto = async () => {
    setBusy(true);
    setMessage('');

    try {
      const allowed = await ensurePermission(
        ImagePicker.requestCameraPermissionsAsync,
        'Allow camera access so you can photograph this recipe.'
      );

      if (!allowed) {
        return;
      }

      applyResult(await ImagePicker.launchCameraAsync(pickerOptions));
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Could not open the camera.'
      );
    } finally {
      setBusy(false);
    }
  };

  const choosePhoto = async () => {
    setBusy(true);
    setMessage('');

    try {
      const allowed = await ensurePermission(
        ImagePicker.requestMediaLibraryPermissionsAsync,
        'Allow photo access so you can choose a picture for this recipe.'
      );

      if (!allowed) {
        return;
      }

      applyResult(await ImagePicker.launchImageLibraryAsync(pickerOptions));
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Could not open your photos.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Recipe photo</Text>
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={styles.preview} resizeMode="cover" />
      ) : (
        <View style={[styles.preview, styles.placeholder]}>
          <Text style={styles.placeholderText}>No photo yet</Text>
        </View>
      )}

      <View style={styles.actions}>
        <Button
          mode="outlined"
          icon="camera"
          onPress={takePhoto}
          disabled={busy}
          textColor={colors.accent}
          style={styles.button}
          theme={{ colors: { primary: colors.accent, outline: colors.border } }}
          accessibilityLabel="Take a recipe photo"
        >
          Camera
        </Button>
        <Button
          mode="outlined"
          icon="image"
          onPress={choosePhoto}
          disabled={busy}
          textColor={colors.accent}
          style={styles.button}
          theme={{ colors: { primary: colors.accent, outline: colors.border } }}
          accessibilityLabel="Choose a recipe photo"
        >
          Library
        </Button>
      </View>

      {imageUrl ? (
        <Button
          onPress={() => {
            setMessage('');
            onChange('');
          }}
          disabled={busy}
          textColor={colors.textMuted}
        >
          Remove photo
        </Button>
      ) : null}

      <Text style={styles.hint}>
        Take a photo or choose one from your library. It is saved with the recipe.
      </Text>
      {message ? <Text style={styles.error}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 4,
    marginBottom: 8,
  },
  label: {
    color: colors.text,
    fontSize: 16,
    marginBottom: 8,
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: colors.card,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  placeholderText: {
    color: colors.textMuted,
    fontSize: 15,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    borderColor: colors.border,
  },
  hint: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 4,
    marginBottom: 8,
  },
  error: {
    color: colors.favorite,
    fontSize: 13,
    marginBottom: 8,
  },
});
