import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme';
import { useNetwork } from '../../hooks/useNetwork';

export const OfflineNotice: React.FC = () => {
    const isConnected = useNetwork();
    if (isConnected) return null;
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.banner}>
                <Text style={styles.text}>Нет соединения</Text>
            </View>
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.error,
    },
    banner: {
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
});
