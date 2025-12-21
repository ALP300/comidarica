import { IconSymbol } from '@/components/ui/icon-symbol';
import { MOCK_USER } from '@/constants/mockData';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
    const settings = [
        { icon: 'person.fill', label: 'Personal Information' },
        { icon: 'bag.fill', label: 'Order History' }, // We have a tab for this, but standard profile has it too usually
        { icon: 'cart.fill', label: 'Payment Methods' },
        { icon: 'star.fill', label: 'Saved Places' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    {/* Using person.fill as fallback for avatar image for now, or just use the mock image */}
                    <Image source={{ uri: MOCK_USER.avatar }} style={styles.avatar} />
                </View>
                <Text style={styles.name}>{MOCK_USER.name}</Text>
                <Text style={styles.email}>{MOCK_USER.email}</Text>
            </View>      
            <ScrollView style={styles.content}>
                {settings.map((item, index) => (
                    <Pressable key={index} style={styles.option} onPress={() => console.log(item.label)}>
                        <View style={styles.optionIcon}>
                            {/* Casting icon name safely or assuming it's valid based on our mappings */}
                            <IconSymbol name={item.icon as any} size={20} color="#333" />
                        </View>
                        <Text style={styles.optionLabel}>{item.label}</Text>
                        <IconSymbol name="chevron.right" size={20} color="#ccc" />
                    </Pressable>
                ))}

                <Pressable style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </Pressable>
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
        alignItems: 'center',
        padding: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#eee',
        marginBottom: 16,
        overflow: 'hidden',
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    email: {
        color: '#666',
        fontSize: 16,
    },
    content: {
        padding: 16,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    optionIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#f8f9fa',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    optionLabel: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
    },
    logoutButton: {
        marginTop: 32,
        alignItems: 'center',
    },
    logoutText: {
        color: '#ff4444',
        fontSize: 16,
        fontWeight: '600',
    },
});
