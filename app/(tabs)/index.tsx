import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryItem } from '@/components/CategoryItem';
import { DishItem } from '@/components/DishItem';
import { RestaurantCard } from '@/components/RestaurantCard';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { CATEGORIES, MOCK_USER, RESTAURANTS } from '@/constants/mockData';
import { fetchProducts } from '@/services/productService';
import { Dish, Product } from '@/types';

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      // Map Product to Dish
      const mappedProducts: Dish[] = data.map((item: Product) => ({
        id: String(item.id),
        name: item.nombre,
        description: item.descripcion,
        price: parseFloat(item.precio),
        image: item.imagen_url,
      }));
      setProducts(mappedProducts);
    } catch (error) {
      console.error('Failed to load products', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRestaurantPress = (id: string) => {
    router.push(`/restaurant/${id}`);
  };

  const addToCart = (dish: Dish) => {
    // Implement add to cart logic or navigate to detail
    console.log('Add to cart', dish.name);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {MOCK_USER.name}!</Text>
            <Text style={styles.subGreeting}>Hungry today?</Text>
          </View>
          <View style={styles.avatar}>
            <IconSymbol name="person.fill" size={24} color="#666" />
          </View>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesList}>
            {CATEGORIES.map((category) => (
              <CategoryItem
                key={category.id}
                category={category}
                onPress={() => console.log('Category pressed', category.name)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured Restaurants */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Restaurants</Text>
          {RESTAURANTS.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onPress={() => handleRestaurantPress(restaurant.id)}
            />
          ))}
        </View>

        {/* Our Menu (API Products) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Menu</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#000" />
          ) : (
            products.map((product) => (
              <DishItem
                key={product.id}
                dish={product}
                onAdd={() => addToCart(product)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  subGreeting: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },
  categoriesList: {
    flexGrow: 0,
  },
});
