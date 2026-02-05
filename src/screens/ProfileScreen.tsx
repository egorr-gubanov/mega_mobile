import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import { Container, Card, Title, Description } from '../components/common/UIComponents';
import { useAppContext } from '../store/AppContext';
import { theme } from '../theme';
import { LogOut, User as UserIcon, ShieldCheck, Mail, Calendar } from 'lucide-react-native';

export const ProfileScreen: React.FC = () => {
    const { user, clearAll } = useAppContext();

    return (
        <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <Container style={styles.container}>
                <Card style={styles.card}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <UserIcon color={theme.colors.white} size={40} />
                        </View>
                    </View>
                    <Title style={styles.name}>{user?.name || 'Егор Романович'}</Title>
                    <Description style={styles.email}>email</Description>

                    <View style={styles.badge}>
                        <ShieldCheck color={theme.colors.primary} size={16} />
                        <Text style={styles.badgeText}>Подтвержден</Text>
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <Title style={styles.statVal}>2026</Title>
                            <Description>Сезон</Description>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.stat}>
                            <Title style={styles.statVal}>Авторизован</Title>
                            <Description>Статус</Description>
                        </View>
                    </View>
                </Card>

                <Card style={styles.infoCard}>
                    <View style={styles.infoItem}>
                        <Mail color={theme.colors.grey} size={20} />
                        <Text style={styles.infoText}>{user?.login || 'egor@itmo.ru'}</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Calendar color={theme.colors.grey} size={20} />
                        <Text style={styles.infoText}>Зарегистрирован: 2026</Text>
                    </View>
                </Card>

                <TouchableOpacity style={styles.logoutBtn} onPress={() => clearAll()}>
                    <LogOut color={theme.colors.error} size={20} />
                    <Text style={styles.logoutText}>Выйти из системы</Text>
                </TouchableOpacity>

                <Description style={styles.footer}>SStats API v1.0</Description>
            </Container>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 10,
    },
    card: {
        padding: 30,
        alignItems: 'center',
    },
    infoCard: {
        marginTop: 10,
        padding: 15,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 0.5,
        borderBottomColor: '#f0f0f0',
    },
    infoText: {
        marginLeft: 15,
        color: theme.colors.text,
        fontSize: 14,
    },
    avatarContainer: {
        marginBottom: 15,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    name: {
        fontSize: 24,
        marginBottom: 4,
        color: theme.colors.text,
    },
    email: {
        marginBottom: 10,
        color: theme.colors.grey,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 15,
        marginBottom: 20,
    },
    badgeText: {
        fontSize: 12,
        color: theme.colors.primary,
        fontWeight: 'bold',
        marginLeft: 5,
    },
    statsRow: {
        flexDirection: 'row',
        width: '100%',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 25,
    },
    stat: {
        flex: 1,
        alignItems: 'center',
    },
    statVal: {
        fontSize: 20,
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
    divider: {
        width: 1,
        height: '100%',
        backgroundColor: '#f0f0f0',
    },
    logoutBtn: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: theme.borderRadius.l,
        borderWidth: 1,
        borderColor: theme.colors.error + '33',
    },
    logoutText: {
        color: theme.colors.error,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    footer: {
        textAlign: 'center',
        marginTop: 40,
        marginBottom: 20,
        fontSize: 11,
        opacity: 0.6,
    }
});
