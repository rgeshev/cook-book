import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors } from '../theme';
import { useContext } from 'react';
import { RecipeContext } from '../contexts/RecipeContext';

export default function Tags({ cuisine }) {
  const { selectedCuisine, setSelectedCuisine } = useContext(RecipeContext);
    const tags = String(cuisine ?? '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

  const pressHandler = (name) => {
    setSelectedCuisine(name === selectedCuisine ? null : name);
  };

  return (
    <View style={styles.row}>
      {tags.map((name, index) => (
        <Pressable
          style={[styles.tag, selectedCuisine === name && styles.tagActive]}
          key={index}
          onPress={() => pressHandler(name)}
        >
            <Text style={[styles.text, selectedCuisine === name && styles.textActive]}>{name}</Text>
        </Pressable>
       ))}
    </View>
  );
}

const styles = StyleSheet.create({
    row: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
    },
    tag: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    tagActive: {
      borderColor: colors.accent,
      backgroundColor: colors.accent,
    },
    text: {
      color: colors.textMuted,
      fontSize: 12,
    },
    textActive: {
      color: colors.background,
      fontWeight: 'bold',
    },
  });