import { StyleSheet, View, Image, Text, ScrollView, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { colors } from '../theme';
import { formatDuration } from '../utils/dateTimeUtils';
import Tags from './Tag';
import RecipeDetailsRow from './RecipeDetailsRow';

export default function RecipeDetails({
    recipe,
}) {
    return (
        <ScrollView contentContainerStyle={styles.content}>
           {recipe.imageUrl ? (
               <Image source={{ uri: recipe.imageUrl }} style={styles.poster} />
           ) : (
               <View style={[styles.poster, styles.posterPlaceholder]} />
           )} 

           <Text style={styles.title}>{recipe.title}</Text>
           <Link
               href={{ pathname: '/users/[userId]', params: { userId: recipe.chef } }}
               asChild
           >
               <Pressable>
                   <Text style={styles.meta}>{recipe.chef} - prep: {formatDuration(recipe.durationMinutes)} minutes</Text>
               </Pressable>
           </Link>

           <View style={styles.genres}>
           <Tags 
               cuisine={recipe.cuisine}
           />
        </View>
           
        <View style={styles.infoBox}>
            <RecipeDetailsRow label="Chef" value={recipe.chef} />
            <RecipeDetailsRow label="Prep Time" value={formatDuration(recipe.durationMinutes)} />
            <RecipeDetailsRow label="Cuisine" value={recipe.cuisine} />
            <RecipeDetailsRow label="Meal" value={recipe.mealType || 'Not set'} />
            <RecipeDetailsRow
              label="Servings"
              value={recipe.servings == null ? '—' : String(recipe.servings)}
            />
            <RecipeDetailsRow label="Vegetarian" value={recipe.vegetarian ? 'Yes' : 'No'} />
            <RecipeDetailsRow label="Calories" value={`${recipe.caloriesPerServing} per serving`} />
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    content: {
        paddingTop: 16,
        paddingHorizontal: 20,
        paddingBottom: 40,
        alignItems: 'center',
    },
    topBar: {
        alignSelf: 'stretch',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    backButton: {
        backgroundColor: colors.card,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    backText: {
        color: colors.text,
        fontSize: 15,
    },
    poster: {
        width: 220,
        height: 330,
        borderRadius: 16,
        marginBottom: 24,
    },
    posterPlaceholder: {
        backgroundColor: colors.border,
    },
    title: {
        color: colors.text,
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    meta: {
        color: colors.accent,
        fontSize: 15,
        marginTop: 8,
    },
    genres: {
        marginTop: 16,
        marginBottom: 28,
    },
    infoBox: {
        alignSelf: 'stretch',
        backgroundColor: colors.card,
        borderRadius: 16,
        paddingHorizontal: 16,
    }
});