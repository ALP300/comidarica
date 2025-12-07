import { IconSymbol } from '@/components/ui/icon-symbol';
import { RESTAURANTS } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function DishDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  // Helper to find dish by ID across all restaurants
  let dish = null;
  for (const r of RESTAURANTS) {
    const d = r.dishes.find(d => d.id === id);
    if (d) {
      dish = d;
      break;
    }
  }

  if (!dish) {
    return (
      <View style={styles.container}>
        <Text>Dish not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    console.log(`Added ${quantity} x ${dish!.name} to cart`);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: dish.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.price}>${dish.price.toFixed(2)}</Text>
        <Text style={styles.description}>{dish.description}</Text>

        <View style={styles.footer}>
          <View style={styles.quantityContainer}>
            <Pressable
              style={styles.quantityButton}
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color="#000" />
              {/* Using code icon as minus/plus fallback if needed, but better to use simple text symbols if icons aren't perfect */}
            </Pressable>
            <Text style={styles.quantityText}>{quantity}</Text>
            <Pressable
              style={styles.quantityButton}
              onPress={() => setQuantity(quantity + 1)}
            >
              <IconSymbol name="chevron.right" size={20} color="#000" />
            </Pressable>
          </View>

          <Pressable style={styles.addButton} onPress={handleAddToCart}>
            <Text style={styles.addButtonText}>Add ${(dish.price * quantity).toFixed(2)}</Text>
          </Pressable>
        </View>
      </View>

      {/* Use light status bar on the image */}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    flex: 1,
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#fff',
    marginTop: -24,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 24,
    padding: 8,
  },
  quantityButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 16,
  },
  addButton: {
    flex: 1,
    backgroundColor: '#000',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
