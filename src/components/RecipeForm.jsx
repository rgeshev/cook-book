import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { router } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import RecipePhotoPicker from './RecipePhotoPicker';
import {
  DEFAULT_SERVINGS,
  MEAL_TYPES,
  SERVINGS_MAX,
  SERVINGS_MIN,
  clampServings,
  normalizeMealType,
  toRecipePayload,
  validateRecipeForm,
} from '../utils/recipeFields';

const emptyForm = {
  title: '',
  chef: '',
  cuisine: '',
  durationMinutes: '',
  caloriesPerServing: '',
  imageUrl: '',
  mealType: '',
  servings: DEFAULT_SERVINGS,
  vegetarian: false,
};

function isRemoteImageUrl(value) {
  return /^https?:\/\//i.test(String(value ?? '').trim());
}

const inputProps = {
  mode: 'outlined',
  textColor: colors.text,
  outlineColor: colors.border,
  activeOutlineColor: colors.accent,
};

function recipeToForm(recipe) {
  if (!recipe) {
    return emptyForm;
  }

  return {
    title: recipe.title ?? '',
    chef: recipe.chef ?? '',
    cuisine: recipe.cuisine ?? '',
    durationMinutes:
      recipe.durationMinutes == null || recipe.durationMinutes === ''
        ? ''
        : String(recipe.durationMinutes),
    caloriesPerServing:
      recipe.caloriesPerServing == null || recipe.caloriesPerServing === ''
        ? ''
        : String(recipe.caloriesPerServing),
    imageUrl: recipe.imageUrl ?? '',
    mealType: normalizeMealType(recipe.mealType),
    servings: clampServings(recipe.servings),
    vegetarian: Boolean(recipe.vegetarian),
  };
}

export default function RecipeForm({ heading, initialRecipe, onSubmit }) {
  const headerHeight = useHeaderHeight();
  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(recipeToForm(initialRecipe));
    setFieldErrors({});
    setError('');
  }, [initialRecipe]);

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!current[key]) {
        return current;
      }

      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const save = async () => {
    const nextErrors = validateRecipeForm(form);
    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setError('');
      return;
    }

    setSaving(true);
    setError('');

    try {
      await onSubmit(toRecipePayload(form));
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
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <Text style={styles.heading}>{heading}</Text>

          <TextInput
            {...inputProps}
            label="Title"
            value={form.title}
            onChangeText={(value) => updateField('title', value)}
            style={styles.input}
            error={Boolean(fieldErrors.title)}
          />
          <FieldError message={fieldErrors.title} />

          <TextInput
            {...inputProps}
            label="Chef"
            value={form.chef}
            onChangeText={(value) => updateField('chef', value)}
            style={styles.input}
            error={Boolean(fieldErrors.chef)}
          />
          <FieldError message={fieldErrors.chef} />

          <TextInput
            {...inputProps}
            label="Cuisine"
            value={form.cuisine}
            onChangeText={(value) => updateField('cuisine', value)}
            style={styles.input}
            placeholder="Italian, Pasta"
            error={Boolean(fieldErrors.cuisine)}
          />
          <FieldError message={fieldErrors.cuisine} />

          <Text style={styles.label}>Meal type</Text>
          <View
            style={[
              styles.pickerBox,
              fieldErrors.mealType ? styles.pickerBoxError : null,
            ]}
          >
            <Picker
              selectedValue={form.mealType}
              onValueChange={(value) => updateField('mealType', value)}
              prompt="Meal type"
              mode="dialog"
              style={styles.picker}
              itemStyle={styles.pickerItem}
              dropdownIconColor={colors.background}
              accessibilityLabel="Meal type"
            >
              <Picker.Item label="Select a meal" value="" color={colors.background} />
              {MEAL_TYPES.map((mealType) => (
                <Picker.Item
                  key={mealType}
                  label={mealType}
                  value={mealType}
                  color={colors.background}
                />
              ))}
            </Picker>
          </View>
          <FieldError message={fieldErrors.mealType} />

          <TextInput
            {...inputProps}
            label="Prep time (minutes)"
            value={form.durationMinutes}
            onChangeText={(value) => updateField('durationMinutes', value)}
            keyboardType="number-pad"
            style={styles.input}
            error={Boolean(fieldErrors.durationMinutes)}
          />
          <FieldError message={fieldErrors.durationMinutes} />

          <Text style={styles.label}>Servings: {form.servings}</Text>
          <Slider
            minimumValue={SERVINGS_MIN}
            maximumValue={SERVINGS_MAX}
            step={1}
            value={form.servings}
            onValueChange={(value) => updateField('servings', clampServings(value))}
            minimumTrackTintColor={colors.accent}
            maximumTrackTintColor={colors.border}
            thumbTintColor={colors.accent}
            accessibilityLabel="Servings"
            style={styles.slider}
          />
          <Text style={styles.hint}>
            Drag to set how many people this recipe serves ({SERVINGS_MIN}–{SERVINGS_MAX}).
          </Text>

          <TextInput
            {...inputProps}
            label="Calories per serving"
            value={form.caloriesPerServing}
            onChangeText={(value) => updateField('caloriesPerServing', value)}
            keyboardType="number-pad"
            style={styles.input}
            error={Boolean(fieldErrors.caloriesPerServing)}
          />
          <FieldError message={fieldErrors.caloriesPerServing} />

          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.label}>Vegetarian</Text>
              <Text style={styles.hint}>Turn on if the recipe has no meat or fish.</Text>
            </View>
            <Switch
              value={form.vegetarian}
              onValueChange={(value) => updateField('vegetarian', value)}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor={colors.text}
              accessibilityLabel="Vegetarian"
            />
          </View>

          <RecipePhotoPicker
            imageUrl={form.imageUrl}
            onChange={(value) => updateField('imageUrl', value)}
          />

          <TextInput
            {...inputProps}
            label="Image URL"
            value={isRemoteImageUrl(form.imageUrl) ? form.imageUrl : ''}
            onChangeText={(value) => updateField('imageUrl', value)}
            placeholder={
              form.imageUrl && !isRemoteImageUrl(form.imageUrl)
                ? 'Photo selected from your device'
                : 'https://'
            }
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Text style={styles.hint}>Or paste an image link.</Text>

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
    </SafeAreaView>
  );
}

function FieldError({ message }) {
  if (!message) {
    return null;
  }

  return <Text style={styles.fieldError}>{message}</Text>;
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
  label: {
    color: colors.text,
    fontSize: 16,
    marginBottom: 6,
  },
  hint: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: 12,
  },
  input: {
    marginBottom: 10,
    backgroundColor: colors.background,
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    backgroundColor: colors.text,
    marginBottom: 10,
    overflow: 'hidden',
  },
  pickerBoxError: {
    borderColor: colors.favorite,
  },
  picker: {
    color: colors.background,
    backgroundColor: colors.text,
    ...(Platform.OS === 'ios' ? { height: 160 } : null),
  },
  pickerItem: {
    color: colors.background,
    fontSize: 16,
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 4,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 8,
    marginBottom: 16,
  },
  switchCopy: {
    flex: 1,
  },
  fieldError: {
    color: colors.favorite,
    fontSize: 13,
    marginTop: -6,
    marginBottom: 10,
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
