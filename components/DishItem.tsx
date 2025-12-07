import { Dish } from '@/types';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

interface DishItemProps {
    dish: Dish;
    onAdd: () => void;
}

export function DishItem({ dish, onAdd }: DishItemProps) {
    return (
        <View style={styles.container}>
            <View style={styles.info}>
                <Text style={styles.name}>{dish.name}</Text>
                <Text style={styles.description} numberOfLines={2}>{dish.description}</Text>
                <Text style={styles.price}>${dish.price.toFixed(2)}</Text>
            </View>
            <View style={styles.action}>
                {dish.image ? (
                    <Image source={{ uri: dish.image }} style={styles.image} />
                ) : null}
                <Pressable onPress={onAdd} style={styles.addButton}>
                    <Text style={styles.addButtonText}>Add</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    info: {
        flex: 1,
        paddingRight: 16,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 4,
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    action: {
        alignItems: 'center',
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: '#eee',
        marginBottom: 8,
    },
    addButton: {
        backgroundColor: '#000',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 16,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
});
