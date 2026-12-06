import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { router } from 'expo-router';
import { colors } from '../theme';

const emptyForm = {
  title: '',
  chef: '',
  cuisine: '',
  durationMinutes: '',
  caloriesPerServing: '',
  imageUrl: '',
};

export default function RecipeForm({ heading, initialRecipe, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!initialRecipe) {
      setForm(emptyForm);
      setError('');
      return;
    }

    setForm({
      title: initialRecipe.title ?? '',
      chef: initialRecipe.chef ?? '',
      cuisine: initialRecipe.cuisine ?? '',
      durationMinutes: String(initialRecipe.durationMinutes ?? ''),
      caloriesPerServing: String(initialRecipe.caloriesPerServing ?? ''),
      imageUrl: initialRecipe.imageUrl ?? '',
    });
    setError('');
  }, [initialRecipe]);

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const save = async () => {
    if (!form.title.trim()) {
      setError('Title is required.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      await onSubmit({
        title: form.title.trim(),
        chef: form.chef.trim() || 'Unknown chef',
        cuisine: form.cuisine.trim() || 'Other',
        durationMinutes: Number(form.durationMinutes) || 0,
        caloriesPerServing: Number(form.caloriesPerServing) || 0,
        imageUrl: form.imageUrl.trim(),
      });
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Could not save this recipe.'
      );
    } finally {
      setSaving(false);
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
        <Text style={styles.heading}>{heading}</Text>

        <TextInput
          label="Title"
          value={form.title}
          onChangeText={(value) => updateField('title', value)}
          mode="outlined"
          style={styles.input}
          textColor={colors.text}
          outlineColor={colors.border}
          activeOutlineColor={colors.accent}
        />
        <TextInput
          label="Chef"
          value={form.chef}
          onChangeText={(value) => updateField('chef', value)}
          mode="outlined"
          style={styles.input}
          textColor={colors.text}
          outlineColor={colors.border}
          activeOutlineColor={colors.accent}
        />
        <TextInput
          label="Cuisine"
          value={form.cuisine}
          onChangeText={(value) => updateField('cuisine', value)}
          mode="outlined"
          style={styles.input}
          placeholder="Italian, Pasta"
          textColor={colors.text}
          outlineColor={colors.border}
          activeOutlineColor={colors.accent}
        />
        <TextInput
          label="Prep time (minutes)"
          value={form.durationMinutes}
          onChangeText={(value) => updateField('durationMinutes', value)}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
          textColor={colors.text}
          outlineColor={colors.border}
          activeOutlineColor={colors.accent}
        />
        <TextInput
          label="Calories per serving"
          value={form.caloriesPerServing}
          onChangeText={(value) => updateField('caloriesPerServing', value)}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
          textColor={colors.text}
          outlineColor={colors.border}
          activeOutlineColor={colors.accent}
        />
        <TextInput
          label="Image URL"
          value={form.imageUrl}
          onChangeText={(value) => updateField('imageUrl', value)}
          mode="outlined"
          style={styles.input}
          textColor={colors.text}
          outlineColor={colors.border}
          activeOutlineColor={colors.accent}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.actions}>
          <Button onPress={() => router.back()} textColor={colors.textMuted}>
            Cancel
          </Button>
          <Button
            mode="contained"
            onPress={save}
            loading={saving}
            disabled={saving}
            buttonColor={colors.accent}
            textColor={colors.background}
          >
            Save
          </Button>
        </View>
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
  heading: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    marginBottom: 10,
    backgroundColor: colors.background,
  },
  error: {
    color: colors.favorite,
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 8,
  },
});
