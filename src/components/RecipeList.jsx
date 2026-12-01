import { Text, View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useContext } from 'react';

import { colors } from '../theme';

import RecipeCard from './RecipeCard';
import { RecipeContext } from '../contexts/RecipeContext';

export default function RecipeList({ 
    onSelect,
 }) {
    const { recipes, selectedCuisine, setSelectedCuisine, mode, deleteRecipe, editRecipe } = useContext(RecipeContext);

    const onPressHandler = (recipe) => {
        switch (mode) {
            case 'view':
                onSelect(recipe);
                break;
            case 'edit':
                editRecipe(recipe.id);
                break;
            case 'delete':
                deleteRecipe(recipe.id);
                break;
            default:
                break;
        }
    };

    const getRecipeIconName = (mode) => {
        switch (mode) {
            case 'edit':
                return 'pencil';
            case 'delete':
                return 'delete';
            default:
                return 'chevron-right';
        }
    };

    return (
        <View style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content}>
            <View styles={styles.header}>
            <Text style={styles.title }>Recipe List</Text> 
            <Text style={styles.subtitle}>{recipes.length} recipes found</Text>
            </View>

            {selectedCuisine && (
                <View style={styles.genreFilter}>
                    <Text style={styles.genreFilterLabel}>Filtered by cuisine:</Text>
                    <Pressable style={styles.genreChip} onPress={() => setSelectedCuisine(null)}>
                        <Text style={styles.genreChipText}>{selectedCuisine} X</Text>
                    </Pressable>
                </View>
            )}
            
            {recipes.map((recipe) => (
                <RecipeCard
                    key={recipe.id}
                    {...recipe}
                    onSelect={() => onPressHandler(recipe)}
                    iconName={getRecipeIconName(mode)}
                />
            ))}
        </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    content: {
        paddingTop: 16,
        paddingHorizontal: 16,
        paddingBottom: 32,
    },
    header: {
        marginBottom: 16,
    },
    title: {
        color: colors.text,
        fontSize: 32,
        fontWeight: 'bold',
    },
    subtitle: {
        color: colors.textMuted,
        fontSize: 15,
        marginTop: 4,
    },
    tabs: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 20,
    },
    tab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: colors.card,
    },
    tabActive: {
        backgroundColor: colors.accent,
    },
    tabText: {
        color: colors.text,
        fontSize: 15,
    },
    tabTextActive: {
        color: colors.background,
        fontWeight: 'bold',
    },
    sortRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 6,
        marginTop: -8,
        marginBottom: 20,
    },
    sortLabel: {
        color: colors.textMuted,
        fontSize: 14,
        marginRight: 2,
    },
    sortOption: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.border,
    },
    sortOptionActive: {
        borderColor: colors.accent,
    },
    sortText: {
        color: colors.textMuted,
        fontSize: 13,
    },
    sortTextActive: {
        color: colors.accent,
        fontWeight: 'bold',
    },
    genreFilter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: -8,
        marginBottom: 20,
    },
    genreFilterLabel: {
        color: colors.textMuted,
        fontSize: 14,
    },
    genreChip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        backgroundColor: colors.accent,
    },
    genreChipText: {
        color: colors.background,
        fontSize: 13,
        fontWeight: 'bold',
    },
    empty: {
        color: colors.textMuted,
        fontSize: 15,
        textAlign: 'center',
        marginTop: 40,
        paddingHorizontal: 20,
    },
});