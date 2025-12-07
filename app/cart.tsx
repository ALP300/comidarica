import { CartItem } from '@/components/CartItem';
import { RESTAURANTS } from '@/constants/mockData';
import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CartScreen() {
    // Mock data for cart
    const cartItems = [
        { ...RESTAURANTS[0].dishes[0], quantity: 1 },
        { ...RESTAURANTS[0].dishes[1], quantity: 2 },
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const deliveryFee = 1.99;
    const total = subtotal + deliveryFee;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Your Order</Text>
            <ScrollView style={styles.items}>
                {cartItems.map((item, index) => (
                    <CartItem
                        key={index}
                        item={item}
                        quantity={item.quantity}
                        onRemove={() => console.log('Remove', item.name)}
                    />
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <View style={styles.row}>
                    <Text style={styles.label}>Subtotal</Text>
                    <Text style={styles.value}>${subtotal.toFixed(2)}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Delivery Fee</Text>
                    <Text style={styles.value}>${deliveryFee.toFixed(2)}</Text>
                </View>
                <View style={[styles.row, styles.totalRow]}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                </View>

                <Pressable style={styles.checkoutButton} onPress={() => console.log('Checkout')}>
                    <Text style={styles.checkoutText}>Checkout</Text>
                </Pressable>
            </View>
            <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
        paddingTop: 60,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 24,
    },
    items: {
        flex: 1,
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    label: {
        fontSize: 16,
        color: '#666',
    },
    value: {
        fontSize: 16,
        color: '#000',
    },
    totalRow: {
        marginBottom: 24,
    },
    totalLabel: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    totalValue: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    checkoutButton: {
        backgroundColor: '#000',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    checkoutText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
