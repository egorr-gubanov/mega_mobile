import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Container, Title, Card, Description, AppInput } from '../components/common/UIComponents';
import { apiService } from '../services/sstats.api';
import { theme } from '../theme';
import { Loader } from '../components/common/Loader';

export const TeamsScreen: React.FC = () => {
    const [teams, setTeams] = useState<any[]>([]);
    const [selectedTeam, setSelectedTeam] = useState<any | null>(null);
    const [players, setPlayers] = useState<any[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadTeams = async () => {
            setLoading(true);
            try {
                const data = await apiService.getTeams({ Limit: 50 });
                setTeams(Array.isArray(data) ? data : []);
            } catch (e) {
                console.error(e);
                setTeams([]);
            } finally {
                setLoading(false);
            }
        };
        loadTeams();
    }, []);

    const handleTeamClick = async (team: any) => {
        setSelectedTeam(team);
        setLoading(true);
        try {
            const data = await apiService.getTeamDetails(team.id);
            setPlayers(Array.isArray(data?.players) ? data.players : []);
        } catch (e) {
            console.error(e);
            setPlayers([]);
        } finally {
            setLoading(false);
        }
    };

    const filteredTeams = (Array.isArray(teams) ? teams : []).filter(t =>
        t?.name?.toLowerCase().includes(search.toLowerCase())
    );

    if (selectedTeam) {
        return (
            <Container>
                <TouchableOpacity onPress={() => setSelectedTeam(null)} style={styles.backBtn}>
                    <Text style={styles.backText}>← Назад к списку команд</Text>
                </TouchableOpacity>

                <View style={styles.teamHeader}>
                    {selectedTeam.logoUrl && <Image source={{ uri: selectedTeam.logoUrl }} style={styles.bigLogo} />}
                    <Title>{selectedTeam.name}</Title>
                    <Description>{selectedTeam.country?.name}</Description>
                </View>

                <Title style={styles.sectionTitle}>Состав команды</Title>

                {loading ? <Loader /> : (
                    <FlatList
                        data={players}
                        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                        renderItem={({ item }) => (
                            <Card style={styles.playerCard}>
                                <View style={styles.playerRow}>
                                    <View style={styles.numberCircle}>
                                        <Text style={styles.numberText}>{item.number || '?'}</Text>
                                    </View>
                                    <View style={styles.playerInfo}>
                                        <Text style={styles.playerName}>{item.name}</Text>
                                        <Text style={styles.playerPosition}>{item.position}</Text>
                                    </View>
                                </View>
                            </Card>
                        )}
                        ListEmptyComponent={<Text style={styles.empty}>Информация об игроках отсутствует</Text>}
                    />
                )}
            </Container>
        );
    }

    return (
        <Container>
            <Title>Команды</Title>
            <AppInput
                placeholder="Поиск команды..."
                value={search}
                onChangeText={setSearch}
            />

            {loading ? <Loader /> : (
                <FlatList
                    data={filteredTeams}
                    numColumns={2}
                    keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.gridItem}
                            onPress={() => handleTeamClick(item)}
                        >
                            <Card style={styles.teamGridCard}>
                                <Image
                                    source={{ uri: item.logoUrl || 'https://via.placeholder.com/60' }}
                                    style={styles.teamLogo}
                                />
                                <Text style={styles.teamGridName} numberOfLines={1}>{item.name}</Text>
                            </Card>
                        </TouchableOpacity>
                    )}
                />
            )}
        </Container>
    );
};

const styles = StyleSheet.create({
    gridItem: {
        flex: 0.5,
        padding: 5,
    },
    teamGridCard: {
        alignItems: 'center',
        padding: 10,
        height: 120,
        justifyContent: 'center',
    },
    teamLogo: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    teamGridName: {
        fontSize: 12,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    backBtn: {
        marginBottom: 15,
    },
    backText: {
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
    teamHeader: {
        alignItems: 'center',
        marginBottom: 20,
    },
    bigLogo: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 18,
        marginBottom: 10,
    },
    playerCard: {
        padding: 10,
        marginBottom: 8,
    },
    playerRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    numberCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    numberText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
    },
    playerInfo: {
        flex: 1,
    },
    playerName: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    playerPosition: {
        fontSize: 12,
        color: theme.colors.grey,
    },
    empty: {
        textAlign: 'center',
        marginTop: 20,
        color: theme.colors.grey,
    }
});
