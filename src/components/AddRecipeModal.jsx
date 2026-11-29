import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Button, Modal, Portal, Text, TextInput } from 'react-native-paper';
import { colors } from '../theme';

const emptyForm = {
  title: '',
  chef: '',
  cuisine: '',
  durationMinutes: '',
  caloriesPerServing: '',
  imageUrl: '',
};

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&q=80';

export default function AddRecipeModal({ visible, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const close = () => {
    setForm(emptyForm);
    setError('');
    onClose();
  };

  const save = () => {
    if (!form.title.trim()) {
      setError('Title is required.');
      return;
    }

    onSave({
      title: form.title.trim(),
      chef: form.chef.trim() || 'Unknown chef',
      cuisine: form.cuisine.trim() || 'Other',
      durationMinutes: Number(form.durationMinutes) || 0,
      caloriesPerServing: Number(form.caloriesPerServing) || 0,
      imageUrl: form.imageUrl.trim() || DEFAULT_IMAGE,
    });

    setForm(emptyForm);
    setError('');
    onClose();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={close}
        contentContainerStyle={styles.modal}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView keyboardShouldPersistTaps="handled">
            <Text style={styles.heading}>Add recipe</Text>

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
              <Button onPress={close} textColor={colors.textMuted}>
                Cancel
              </Button>
              <Button mode="contained" onPress={save} buttonColor={colors.accent} textColor={colors.background}>
                Save
              </Button>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    backgroundColor: colors.card,
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 16,
    maxHeight: '85%',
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
