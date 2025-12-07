import { IconSymbol } from '@/components/ui/icon-symbol';
import { Restaurant } from '@/types';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

interface RestaurantCardProps {
    restaurant: Restaurant;
    onPress: () => void;
}

export function RestaurantCard({ restaurant, onPress }: RestaurantCardProps) {
    return (
        <Pressable onPress={onPress} style={styles.container}>
            <Image source={{ uri: restaurant.image }} style={styles.image} />
            <View style={styles.info}>
                <View style={styles.header}>
                    <Text style={styles.name}>{restaurant.name}</Text>
                    <View style={styles.rating}>
                        <IconSymbol name="star.fill" size={16} color="#f4c430" />
                        <Text style={styles.ratingText}>{restaurant.rating}</Text>
                    </View>
                </View>
                <Text style={styles.details}>
                    {restaurant.deliveryTime} • ${restaurant.deliveryFee.toFixed(2)} delivery
                </Text>
            </View>
        </Pressable>
    );
}

// NOTE: I used 'house.fill' as a placeholder for a star icon because I'm not sure if 'star.fill' is mapped. 
// I should probably map 'star.fill' in icon-symbol.tsx for better UX.

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: {
        width: '100%',
        height: 180,
    },
    info: {
        padding: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    rating: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 12,
    },
    ratingText: {
        marginLeft: 4,
        fontWeight: '600',
        fontSize: 14,
    },
    details: {
        color: '#666',
        fontSize: 14,
    },
});
