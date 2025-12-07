import { CategoryItem } from '@/components/CategoryItem';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { CATEGORIES } from '@/constants/mockData';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
      </View>
      <View style={styles.searchContainer}>
        <IconSymbol name="paperplane.fill" size={20} color="#999" />
        <TextInput placeholder="Search restaurants and food" style={styles.input} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Top Categories</Text>
        <View style={styles.categoriesGrid}>
          {CATEGORIES.map((cat, index) => (
            <View key={cat.id} style={styles.categoryWrapper}>
              <CategoryItem category={cat} onPress={() => { }} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 12,
    marginBottom: 24,
  },
  input: {
    marginLeft: 12,
    fontSize: 16,
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryWrapper: {
    width: '25%', // 4 items per row
    alignItems: 'center',
    marginBottom: 16,
  },
});
