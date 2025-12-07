import { IconSymbol } from '@/components/ui/icon-symbol';
import { Dish } from '@/types';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

interface CartItemProps {
    item: Dish;
    quantity: number;
    onRemove: () => void;
}

export function CartItem({ item, quantity, onRemove }: CartItemProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.quantity}>{quantity}x</Text>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            </View>
            <Pressable onPress={onRemove}>
                {/* Using person.fill as a placeholder for trash/remove because I didn't map trash yet. */}
                <IconSymbol name="person.fill" size={20} color="#ff4444" />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    quantity: {
        fontWeight: 'bold',
        marginRight: 12,
        fontSize: 16,
        color: '#333',
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 8,
        marginRight: 12,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '500',
    },
    price: {
        color: '#666',
    },
});
