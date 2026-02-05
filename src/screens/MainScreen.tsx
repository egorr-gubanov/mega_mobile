import React, { useEffect, useState } from 'react';
import { FlatList, RefreshControl, View, Text, StyleSheet } from 'react-native';
import { Title, Container } from '../components/common/UIComponents';
import { MatchCard } from '../components/MatchCard';
import { Loader } from '../components/common/Loader';
import { apiService } from '../services/sstats.api';
import { cacheService } from '../services/cache.service';
import { useAppContext } from '../store/AppContext';
import { theme } from '../theme';

export const MainScreen: React.FC = () => {
    const { isLoading, setLoading, setError, isFromCache, setIsFromCache } = useAppContext();
    const [matches, setMatches] = useState<any[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadMatches = async (showLoader = true) => {
        if (showLoader) setLoading(true);
        setError(null);
        setIsFromCache(false);

        try {
            const data = await apiService.getMatches({ Upcoming: true, Limit: 20 });

            if (Array.isArray(data) && data.length > 0) {
                setMatches(data);
                await cacheService.saveMatches(data);
            } else {
                throw new Error('Нет предстоящих матчей');
            }
        } catch (e: any) {
            console.log('API Error, trying cache...', e?.message || e);
            const cached = await cacheService.getMatches();
            if (cached && Array.isArray(cached.data)) {
                setMatches(cached.data);
                setIsFromCache(true);
                setError('Данные загружены');
            } else {
                setError(e?.message || 'Не удалось загрузить данные');
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadMatches();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadMatches(false);
    };

    if (isLoading && !refreshing) return <Loader />;

    return (
        <Container>
            <Title style={styles.title}>Ближайшие матчи</Title>

            {isFromCache && (
                <View style={styles.cacheBanner}>
                    <Text style={styles.cacheText}>Вы просматриваете данные из кэша</Text>
                </View>
            )}

            <FlatList
                data={Array.isArray(matches) ? matches : []}
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                renderItem={({ item }) => <MatchCard match={item} isFromCache={isFromCache} />}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />
                }
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text>Матчей не найдено</Text>
                    </View>
                }
                contentContainerStyle={styles.list}
            />
        </Container>
    );
};

const styles = StyleSheet.create({
    title: {
        marginBottom: 10,
        fontSize: 24,
    },
    list: {
        paddingBottom: 20,
    },
    cacheBanner: {
        backgroundColor: '#fff3cd',
        padding: 8,
        borderRadius: 8,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#ffeeba',
    },
    cacheText: {
        color: '#856404',
        fontSize: 12,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    empty: {
        marginTop: 50,
        alignItems: 'center',
    }
});
