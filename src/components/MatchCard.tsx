import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Card, Title } from './common/UIComponents';
import { theme } from '../theme';
import { useNavigation } from '@react-navigation/native';

interface MatchCardProps {
    match: any;
    isFromCache?: boolean;
}
export const MatchCard: React.FC<MatchCardProps> = ({ match, isFromCache }) => {
    const navigation = useNavigation<any>();
    const homeTeam = match.homeTeam || {};
    const awayTeam = match.awayTeam || {};
    const league = match.season?.league || match.league || {};
    const country = league.country || homeTeam.country || { name: 'Неизвестно', code: 'UN' };
    const matchDate = match.date ? new Date(match.date).toLocaleDateString('ru-RU') : 'Нет даты';
    const time = match.time || (match.date ? new Date(match.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--');
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('MatchDetails', { id: match.id })}
        >
            <Card style={styles.card}>
                {isFromCache && (
                    <View style={styles.cacheLabel}>
                        <Text style={styles.cacheText}>Из кэша</Text>
                    </View>
                )}

                <View style={styles.header}>
                    {league.logoUrl && <Image source={{ uri: league.logoUrl }} style={styles.logo} />}
                    <View style={styles.headerText}>
                        <Title style={styles.leagueName}>{league.name || 'Название лиги'}</Title>
                        <View style={styles.countryRow}>
                            <Image
                                source={{ uri: `https://flagsapi.com/${country.code || 'UN'}/flat/64.png` }}
                                style={styles.flag}
                            />
                            <Text style={styles.countryName}>{country.name}</Text>
                        </View>
                    </View>
                    <Text style={styles.dateTime}>{matchDate} {time}</Text>
                </View>

                <View style={styles.teamsContainer}>
                    <View style={styles.team}>
                        <Image source={{ uri: homeTeam.logoUrl || 'https://via.placeholder.com/50' }} style={styles.teamLogo} />
                        <Text style={styles.teamName} numberOfLines={2}>{homeTeam.name || 'Команда 1'}</Text>
                    </View>

                    <Text style={styles.vs}>VS</Text>

                    <View style={styles.team}>
                        <Image source={{ uri: awayTeam.logoUrl || 'https://via.placeholder.com/50' }} style={styles.teamLogo} />
                        <Text style={styles.teamName} numberOfLines={2}>{awayTeam.name || 'Команда 2'}</Text>
                    </View>
                </View>
            </Card>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 12,
        padding: 12,
    },
    cacheLabel: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: theme.colors.grey,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderBottomLeftRadius: 8,
    },
    cacheText: {
        fontSize: 10,
        color: '#fff',
        fontWeight: 'bold',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        borderBottomWidth: 0.5,
        borderBottomColor: '#eee',
        paddingBottom: 8,
    },
    logo: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
    },
    headerText: {
        flex: 1,
        marginLeft: 10,
    },
    leagueName: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    countryRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    flag: {
        width: 16,
        height: 12,
        marginRight: 4,
        backgroundColor: '#eee',
    },
    countryName: {
        fontSize: 12,
        color: theme.colors.grey,
    },
    dateTime: {
        fontSize: 12,
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
    teamsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    team: {
        flex: 1,
        alignItems: 'center',
    },
    teamLogo: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    teamName: {
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
    vs: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.grey,
        marginHorizontal: 10,
    }
});
