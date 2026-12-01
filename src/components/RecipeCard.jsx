import { Text, View, StyleSheet, Image, Pressable } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { colors } from '../theme';
import { formatDuration } from '../utils/dateTimeUtils';
import Tag from './Tag';

export default function RecipeCard({
    title,
    description,
    caloriesPerServing,
    imageUrl,
    chef,
    cuisine,
    durationMinutes,
    servings,
    onSelect,
    iconName,
}) {
    return (
        <Pressable style={styles.card} onPress={onSelect}>
            {imageUrl ? (
                <Image source={{ uri: imageUrl }} style={styles.poster} />
            ) : (
                <View style={[styles.poster, styles.posterPlaceholder]} />
            )}

            < View style={styles.info}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{title}</Text>
                    {iconName ? (
                        <MaterialCommunityIcons
                            name={iconName}
                            size={22}
                            color={iconName === 'delete' ? colors.favorite : colors.textMuted}
                        />
                    ) : null}
                </View>
                <Text style={styles.subtitle}>{chef} - prep: {formatDuration(durationMinutes)} minutes</Text>
                <Text style={styles.calories}>{caloriesPerServing} calories per serving</Text>
                <Tag cuisine={cuisine} />
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
    },
    poster: {
        width: 90,
        height: 135,
        borderRadius: 10,
    },
    posterPlaceholder: {
        backgroundColor: colors.border,
    },
    info: {
        flex: 1,
        marginLeft: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        flex: 1,
        marginRight: 8,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    description: {
        fontSize: 16,
        color: colors.textMuted,
    },
    calories: {
        fontSize: 14,
        color: colors.textMuted,
    },
    servings: {
        fontSize: 14,
        color: colors.textMuted,
    },
})