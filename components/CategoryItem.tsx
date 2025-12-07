import { Category } from '@/types';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

interface CategoryItemProps {
    category: Category;
    onPress: () => void;
}

export function CategoryItem({ category, onPress }: CategoryItemProps) {
    return (
        <Pressable onPress={onPress} style={styles.container}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: category.image }} style={styles.image} />
            </View>
            <Text style={styles.title}>{category.name}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginRight: 16,
    },
    imageContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#f0f0f0',
        overflow: 'hidden',
        marginBottom: 8,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    title: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
});
