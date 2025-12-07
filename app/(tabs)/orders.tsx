import { MOCK_ORDERS } from '@/constants/mockData';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrdersScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.headerTitle}>Past Orders</Text>
            <FlatList
                data={MOCK_ORDERS}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.orderCard}>
                        <View style={styles.orderHeader}>
                            <Text style={styles.restaurantName}>{item.restaurantName}</Text>
                            <Text style={styles.status}>{item.status}</Text>
                        </View>
                        <Text style={styles.date}>{item.date}</Text>
                        <Text style={styles.items}>{item.items.join(', ')}</Text>
                        <View style={styles.footer}>
                            <Text style={styles.total}>${item.total.toFixed(2)}</Text>
                            <Text style={styles.reorder}>Reorder</Text>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        padding: 16,
        backgroundColor: '#fff',
    },
    list: {
        padding: 16,
    },
    orderCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    restaurantName: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    status: {
        color: '#4caf50',
        fontWeight: '600',
    },
    date: {
        color: '#666',
        fontSize: 14,
        marginBottom: 8,
    },
    items: {
        fontSize: 14,
        color: '#333',
        marginBottom: 12,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 12,
    },
    total: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    reorder: {
        color: '#007bff',
        fontWeight: '600',
    },
});
