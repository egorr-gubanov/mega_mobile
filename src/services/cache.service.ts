import AsyncStorage from '@react-native-async-storage/async-storage';

const MATCHES_CACHE_KEY = '@matches_cache';

export const cacheService = {
    saveMatches: async (matches: any[]) => {
        try {
            if (!Array.isArray(matches)) {
                console.log('Cannot cache');
                return;
            }

            const toCache = matches.slice(0, 10);
            await AsyncStorage.setItem(MATCHES_CACHE_KEY, JSON.stringify({
                timestamp: Date.now(),
                data: toCache
            }));
        } catch (e) {
            console.error('Failed to save', e);
        }
    },

    getMatches: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(MATCHES_CACHE_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : null;
        } catch (e) {
            console.error('Failed to get', e);
            return null;
        }
    }
};
