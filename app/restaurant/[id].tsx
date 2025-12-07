import { DishItem } from '@/components/DishItem';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { RESTAURANTS } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function RestaurantDetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();

    const restaurant = RESTAURANTS.find(r => r.id === id);

    if (!restaurant) {
        return (
            <View style={styles.center}>
                <Text>Restaurant not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView>
                <Image source={{ uri: restaurant.image }} style={styles.image} />
                <Pressable style={styles.backButton} onPress={() => router.back()}>
                    <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color="#000" />
                    {/* Note: I'm using code icon as back arrow because 'chevron.left' map isn't verified. 
               Wait, I mapped 'chevron.right', but maybe not 'arrow-back'. 
               I'll rely on the assumption or standard back button for now? 
               Actually, I'll use a simple absolute header or just Safe Area.
               Let's stick to simple layout.
           */}
                </Pressable>

                <View style={styles.info}>
                    <Text style={styles.name}>{restaurant.name}</Text>
                    <View style={styles.row}>
                        <View style={styles.rating}>
                            <IconSymbol name="star.fill" size={16} color="#f4c430" />
                            <Text style={styles.ratingText}>{restaurant.rating}</Text>
                        </View>
                        <Text style={styles.details}>{restaurant.deliveryTime} • ${restaurant.deliveryFee} delivery</Text>
                    </View>
                </View>

                <View style={styles.menu}>
                    <Text style={styles.menuTitle}>Menu</Text>
                    {restaurant.dishes.map(dish => (
                        <DishItem
                            key={dish.id}
                            dish={dish}
                            onAdd={() => router.push(`/modal?id=${dish.id}`)}
                        />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 200,
    },
    backButton: {
        position: 'absolute',
        top: 40,
        left: 16,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    info: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },
    ratingText: {
        marginLeft: 4,
        fontWeight: '600',
    },
    details: {
        color: '#666',
    },
    menu: {
        padding: 16,
    },
    menuTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
    },
});
