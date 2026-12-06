import { Text, View, StyleSheet, ScrollView, Pressable, RefreshControl, Alert } from 'react-native';
import { useContext } from 'react';
import { router } from 'expo-router';

import { colors } from '../theme';

import RecipeCard from './RecipeCard';
import ModeBar from './ModeBar';
import DataStatus, { ErrorBanner } from './DataStatus';
import { RecipeContext } from '../contexts/RecipeContext';

export default function RecipeList({
    favoritesOnly = false,
 }) {
    const {
        recipes,
        allRecipes,
        selectedCuisine,
        setSelectedCuisine,
        mode,
        deleteRecipe,
        refreshRecipes,
        isLoading,
        isRefreshing,
        error,
    } = useContext(RecipeContext);
    const displayedRecipes = favoritesOnly
        ? recipes.filter((recipe) => recipe.favorite)
        : recipes;

    const openRecipe = (recipe) => {
        router.push({
            pathname: '/recipe/[id]',
            params: { id: String(recipe.id) },
        });
    };

    const onPressHandler = async (recipe) => {
        if (favoritesOnly) {
            openRecipe(recipe);
            return;
        }

        switch (mode) {
            case 'view':
                openRecipe(recipe);
                break;
            case 'edit':
                router.push({
                    pathname: '/recipe/edit/[id]',
                    params: { id: String(recipe.id) },
                });
                break;
            case 'delete':
                try {
                    await deleteRecipe(recipe.id);
                } catch (deleteError) {
                    Alert.alert(
                        'Could not delete recipe',
                        deleteError instanceof Error
                            ? deleteError.message
                            : 'Please try again.'
                    );
                }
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

    if (isLoading && allRecipes.length === 0) {
        return <DataStatus isLoading />;
    }

    if (error && allRecipes.length === 0) {
        return <DataStatus error={error} onRetry={refreshRecipes} />;
    }

    return (
        <View style={styles.screen}>
        <ScrollView
            contentContainerStyle={styles.content}
            refreshControl={
                <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={refreshRecipes}
                    tintColor={colors.accent}
                    colors={[colors.accent]}
                />
            }
        >
            <View style={styles.header}>
            <Text style={styles.title }>{favoritesOnly ? 'Favorites' : 'Recipe List'}</Text> 
            <Text style={styles.subtitle}>{displayedRecipes.length} recipes found</Text>
            </View>

            <ErrorBanner message={error} onRetry={refreshRecipes} />

            {selectedCuisine && (
                <View style={styles.genreFilter}>
                    <Text style={styles.genreFilterLabel}>Filtered by cuisine:</Text>
                    <Pressable style={styles.genreChip} onPress={() => setSelectedCuisine(null)}>
                        <Text style={styles.genreChipText}>{selectedCuisine} X</Text>
                    </Pressable>
                </View>
            )}
            
            {displayedRecipes.length === 0 ? (
                <Text style={styles.empty}>
                    {favoritesOnly ? 'No favorite recipes yet.' : 'No recipes found.'}
                </Text>
            ) : (
                displayedRecipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.id}
                        {...recipe}
                        onSelect={() => onPressHandler(recipe)}
                        iconName={getRecipeIconName(favoritesOnly ? 'view' : mode)}
                    />
                ))
            )}
        </ScrollView>
        {favoritesOnly ? null : <ModeBar />}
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
        flexGrow: 1,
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
