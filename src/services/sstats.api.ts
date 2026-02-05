import axios, { AxiosInstance } from 'axios';

const BASE_URL = 'https://api.sstats.net';
const API_KEY = '';

export const sstatsApi: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
        ...(API_KEY ? { 'X-API-KEY': API_KEY } : {}),
    },
});

export const apiService = {
    getMatches: async (params: any) => {
        try {
            const response = await sstatsApi.get('/Games/list', { params });
            return response.data?.data || [];
        } catch (e) {
            console.error('getMatches error:', e);
            return [];
        }
    },
    getMatchDetails: async (id: number) => {
        try {
            const response = await sstatsApi.get(`/Games/${id}`);
            return response.data?.data || response.data;
        } catch (e) {
            console.error('getMatchDetails error:', e);
            return null;
        }
    },
    getLeagues: async () => {
        try {
            const response = await sstatsApi.get('/Leagues');
            return response.data?.data || [];
        } catch (e) {
            console.error('getLeagues error:', e);
            return [];
        }
    },
    getTeams: async (params: any) => {
        try {
            const response = await sstatsApi.get('/Teams/list', { params });
            return response.data?.data || [];
        } catch (e) {
            console.error('getTeams error:', e);
            return [];
        }
    },
    getTeamDetails: async (id: number) => {
        try {
            const response = await sstatsApi.get(`/Teams/${id}`);
            return response.data?.data || response.data;
        } catch (e) {
            console.error('getTeamDetails error:', e);
            return null;
        }
    },
    getOdds: async (gameId: number) => {
        try {
            const response = await sstatsApi.get(`/Odds/${gameId}`);
            return response.data?.data || response.data;
        } catch (e) {
            console.error('getOdds error:', e);
            return null;
        }
    }
};
