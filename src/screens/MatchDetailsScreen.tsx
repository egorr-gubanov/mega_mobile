import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Container, Card, Title, Description, AppButton, ButtonText } from '../components/common/UIComponents';
import { Loader } from '../components/common/Loader';
import { apiService } from '../services/sstats.api';
import { theme } from '../theme';

type DetailsRouteProp = RouteProp<any, 'MatchDetails'>;

export const MatchDetailsScreen: React.FC = () => {
    const route = useRoute<DetailsRouteProp>();
    const { id } = route.params;
    const [match, setMatch] = useState<any>(null);
    const [odds, setOdds] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const [detailsResponse, oddsData] = await Promise.all([
                    apiService.getMatchDetails(id),
                    apiService.getOdds(id)
                ]);

                // Documentation shows /Games/{id} returns { status, data: { game: {...}, ... } }
                // So detailsResponse is likely the 'data' object.
                const gameData = detailsResponse?.game || (detailsResponse?.id ? detailsResponse : null);
                setMatch(gameData);

                // Parse odds from the new market structure if available
                if (oddsData && Array.isArray(oddsData.odds)) {
                    // Try to find MarketId: 1 (1X2)
                    const winnerMarket = oddsData.odds.find((m: any) => m.marketId === 1);
                    if (winnerMarket && Array.isArray(winnerMarket.odds)) {
                        const o1 = winnerMarket.odds.find((o: any) => o.name === 'Home')?.value;
                        const ox = winnerMarket.odds.find((o: any) => o.name === 'Draw')?.value;
                        const o2 = winnerMarket.odds.find((o: any) => o.name === 'Away')?.value;
                        setOdds({ winner1: o1, draw: ox, winner2: o2 });
                    }
                } else if (oddsData?.winner1) {
                    setOdds(oddsData);
                }
            } catch (e) {
                console.error('Fetch details error:', e);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return <Loader />;
    if (!match) return <Container><Text style={styles.empty}>Матч не найден</Text></Container>;

    const homeTeam = match.homeTeam || {};
    const awayTeam = match.awayTeam || {};
    const league = match.season?.league || match.league || {};
    const country = league.country || homeTeam.country || { name: 'Неизвестно', code: 'UN' };

    return (
        <ScrollView style={styles.scroll}>
            <Container>
                <Card style={styles.scoreCard}>
                    <View style={styles.teams}>
                        <View style={styles.team}>
                            {homeTeam.logoUrl && <Image source={{ uri: homeTeam.logoUrl }} style={styles.logo} />}
                            <Text style={styles.teamName}>{homeTeam.name || 'Команда 1'}</Text>
                        </View>
                        <View style={styles.scoreRow}>
                            <Text style={styles.score}>{match.homeResult ?? '-'}</Text>
                            <Text style={styles.vs}>:</Text>
                            <Text style={styles.score}>{match.awayResult ?? '-'}</Text>
                        </View>
                        <View style={styles.team}>
                            {awayTeam.logoUrl && <Image source={{ uri: awayTeam.logoUrl }} style={styles.logo} />}
                            <Text style={styles.teamName}>{awayTeam.name || 'Команда 2'}</Text>
                        </View>
                    </View>
                    <Text style={styles.status}>{match.statusName ?? 'Предстоящий'}</Text>
                </Card>

                {odds && (
                    <>
                        <Title style={styles.sectionTitle}>Коэффициенты</Title>
                        <Card style={styles.oddsCard}>
                            <View style={styles.oddsRow}>
                                <View style={styles.oddBox}>
                                    <Text style={styles.oddLabel}>П1</Text>
                                    <Text style={styles.oddVal}>{odds.winner1 || '-'}</Text>
                                </View>
                                <View style={styles.oddBox}>
                                    <Text style={styles.oddLabel}>Ничья</Text>
                                    <Text style={styles.oddVal}>{odds.draw || '-'}</Text>
                                </View>
                                <View style={styles.oddBox}>
                                    <Text style={styles.oddLabel}>П2</Text>
                                    <Text style={styles.oddVal}>{odds.winner2 || '-'}</Text>
                                </View>
                            </View>
                            <Description style={styles.disclaimer}>* sstats.net</Description>
                        </Card>
                    </>
                )}

                <Title style={styles.sectionTitle}>Информация</Title>
                <Card>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Лига:</Text>
                        <Text style={styles.infoVal}>{league.name || 'Неизвестно'}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Страна:</Text>
                        <Text style={styles.infoVal}>{country.name || 'Неизвестно'}</Text>
                    </View>
                    {match.venue?.name && (
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Стадион:</Text>
                            <Text style={styles.infoVal}>{match.venue.name}</Text>
                        </View>
                    )}
                </Card>

                <AppButton style={styles.btn} onPress={() => alert('Уведомление включено')}>
                    <ButtonText>Следить за матчем</ButtonText>
                </AppButton>
            </Container>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: theme.colors.background },
    scoreCard: { padding: 20, alignItems: 'center', marginTop: 10 },
    teams: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%' },
    team: { flex: 1, alignItems: 'center' },
    logo: { width: 60, height: 60, resizeMode: 'contain', marginBottom: 10 },
    teamName: { fontWeight: 'bold', fontSize: 13, textAlign: 'center', color: theme.colors.text },
    scoreRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 },
    score: { fontSize: 32, fontWeight: '900', color: theme.colors.primary },
    vs: { fontSize: 24, marginHorizontal: 5, color: theme.colors.grey },
    status: { marginTop: 15, color: theme.colors.grey, fontSize: 12, textTransform: 'uppercase' },
    sectionTitle: { marginTop: 25, marginBottom: 10, fontSize: 18, color: theme.colors.text },
    oddsCard: { padding: 15 },
    oddsRow: { flexDirection: 'row', justifyContent: 'space-between' },
    oddBox: { flex: 1, alignItems: 'center', backgroundColor: '#f8f9fa', padding: 10, borderRadius: 8, marginHorizontal: 5 },
    oddLabel: { fontSize: 12, color: theme.colors.grey, marginBottom: 4 },
    oddVal: { fontSize: 18, fontWeight: 'bold', color: theme.colors.primary },
    disclaimer: { marginTop: 10, fontSize: 10, textAlign: 'center', color: theme.colors.grey },
    infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    infoLabel: { color: theme.colors.grey },
    infoVal: { fontWeight: 'bold', color: theme.colors.text },
    btn: { marginTop: 30, marginBottom: 50 },
    empty: { textAlign: 'center', marginTop: 50, color: theme.colors.grey }
});
