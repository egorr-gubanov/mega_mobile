import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text, FlatList, Image } from 'react-native';
import { Container, Title, Description, AppButton, ButtonText } from '../components/common/UIComponents';
import { MatchCard } from '../components/MatchCard';
import { apiService } from '../services/sstats.api';
import { theme } from '../theme';
import { Loader } from '../components/common/Loader';

const TIME_FILTERS = [
    { id: 'day', label: 'День' },
    { id: 'week', label: 'Неделя' },
    { id: 'month', label: 'Месяц' },
];

export const SearchScreen: React.FC = () => {
    const [allLeagues, setAllLeagues] = useState<any[]>([]);
    const [countries, setCountries] = useState<any[]>([]);
    const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
    const [filteredLeagues, setFilteredLeagues] = useState<any[]>([]);
    const [selectedLeague, setSelectedLeague] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState('week');
    const [results, setResults] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isArchive, setIsArchive] = useState(false);

    useEffect(() => {
        const fetchAllData = async () => {
            setIsLoading(true);
            try {
                const leaguesData = await apiService.getLeagues();
                if (Array.isArray(leaguesData)) {
                    setAllLeagues(leaguesData);

                    const countryMap = new Map();
                    leaguesData.forEach(league => {
                        const country = league.country || (league.season?.league?.country);
                        if (country && country.code) {
                            countryMap.set(country.code, country);
                        }
                    });

                    const countryList = Array.from(countryMap.values()).sort((a, b) => a.name.localeCompare(b.name));
                    setCountries(countryList);

                    if (countryMap.has('RU')) {
                        setSelectedCountry('RU');
                    } else if (countryList.length > 0) {
                        setSelectedCountry(countryList[0].code);
                    }
                }
            } catch (e) {
                console.error('Error fetching', e);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAllData();
    }, []);

    useEffect(() => {
        if (selectedCountry) {
            const leagueList = allLeagues.filter(league => {
                const country = league.country || (league.season?.league?.country);
                return country?.code === selectedCountry;
            });
            setFilteredLeagues(leagueList);
            if (selectedLeague && !leagueList.find(l => l.id === selectedLeague)) {
                setSelectedLeague(null);
            }
        } else {
            setFilteredLeagues([]);
        }
    }, [selectedCountry, allLeagues]);

    const handleSearch = async (archive = false) => {
        if (!selectedLeague) {
            alert('Выберите лигу');
            return;
        }

        setIsLoading(true);
        setIsArchive(archive);

        try {
            const params: any = {
                LeagueId: selectedLeague,
                Limit: 20
            };

            if (archive) {
                params.Ended = true;
            } else {
                params.Upcoming = true;
            }

            const data = await apiService.getMatches(params);
            setResults(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error(e);
            alert('Ошибка при поиске');
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Container>
            <Title>Поиск матчей</Title>

            <View style={styles.filters}>
                <Description>1. Выберите страну:</Description>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalList}>
                    {countries.map((country) => (
                        <TouchableOpacity
                            key={country.code}
                            style={[styles.countryChip, selectedCountry === country.code && styles.activeChip]}
                            onPress={() => setSelectedCountry(country.code)}
                        >
                            <Image
                                source={{ uri: `https://flagsapi.com/${country.code}/flat/64.png` }}
                                style={styles.miniFlag}
                            />
                            <Text style={[styles.chipText, selectedCountry === country.code && styles.activeChipText]}>
                                {country.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Description style={styles.label}>2. Выберите лигу:</Description>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalList}>
                    {filteredLeagues.length > 0 ? filteredLeagues.map((league) => (
                        <TouchableOpacity
                            key={league.id}
                            style={[styles.chip, selectedLeague === league.id && styles.activeChip]}
                            onPress={() => setSelectedLeague(league.id)}
                        >
                            <Text style={[styles.chipText, selectedLeague === league.id && styles.activeChipText]}>
                                {league.name}
                            </Text>
                        </TouchableOpacity>
                    )) : (
                        <Text style={styles.noDataText}>Нет доступных лиг</Text>
                    )}
                </ScrollView>

                <Description style={styles.label}>3. Временной отрезок:</Description>
                <View style={styles.timeRow}>
                    {TIME_FILTERS.map((f) => (
                        <TouchableOpacity
                            key={f.id}
                            style={[styles.timeBtn, selectedTime === f.id && styles.activeTimeBtn]}
                            onPress={() => setSelectedTime(f.id)}
                        >
                            <Text style={[styles.timeBtnText, selectedTime === f.id && styles.activeTimeBtnText]}>
                                {f.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.actionButtons}>
                    <AppButton style={styles.searchBtn} onPress={() => handleSearch(false)}>
                        <ButtonText>Показать матчи</ButtonText>
                    </AppButton>

                    <AppButton style={styles.archiveBtn} onPress={() => handleSearch(true)}>
                        <ButtonText style={styles.archiveBtnText}>Архив</ButtonText>
                    </AppButton>
                </View>
            </View>
            {isLoading && results.length === 0 ? (
                <Loader />
            ) : (
                <FlatList
                    data={Array.isArray(results) ? results : []}
                    keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                    renderItem={({ item }) => <MatchCard match={item} />}
                    ListHeaderComponent={results.length > 0 ? <Title style={styles.resultsTitle}>{isArchive ? 'Архив матчей' : 'Результаты'}</Title> : null}
                    ListEmptyComponent={results.length === 0 && !isLoading ? <View style={styles.empty}><Text>Результатов нет</Text></View> : null}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}
        </Container>
    );
};
const styles = StyleSheet.create({
    filters: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    label: {
        marginTop: 15,
    },
    horizontalList: {
        marginTop: 8,
        flexDirection: 'row',
    },
    countryChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    miniFlag: {
        width: 20,
        height: 15,
        marginRight: 6,
    },
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    activeChip: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    chipText: {
        fontSize: 12,
        color: '#333',
    },
    activeChipText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    timeRow: {
        flexDirection: 'row',
        marginTop: 8,
    },
    timeBtn: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e0e0e0',
        backgroundColor: '#fff',
    },
    activeTimeBtn: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    timeBtnText: {
        fontSize: 12,
    },
    activeTimeBtnText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    actionButtons: {
        flexDirection: 'row',
        marginTop: 15,
        gap: 10,
    },
    searchBtn: {
        flex: 2,
    },
    archiveBtn: {
        flex: 1,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.grey,
    },
    archiveBtnText: {
        color: theme.colors.grey,
    },
    resultsTitle: {
        fontSize: 18,
        marginVertical: 10,
    },
    empty: {
        marginTop: 20,
        alignItems: 'center',
    },
    noDataText: {
        color: theme.colors.grey,
        fontSize: 12,
        marginVertical: 10,
    }
});
