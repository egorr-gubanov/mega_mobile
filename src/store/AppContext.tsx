import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = '@auth_user';

interface AppState {
    user: any | null;
    isLoggedIn: boolean;
    isAppReady: boolean;
    isLoading: boolean;
    error: string | null;
    isFromCache: boolean;
}

interface AppContextType extends AppState {
    setUser: (user: any) => void;
    setLoggedIn: (value: boolean) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setIsFromCache: (value: boolean) => void;
    clearAll: () => void;
}

const initialState: AppState = {
    user: null,
    isLoggedIn: false,
    isAppReady: false,
    isLoading: false,
    error: null,
    isFromCache: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AppState>(initialState);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const savedUser = await AsyncStorage.getItem(AUTH_KEY);
                if (savedUser) {
                    setState(prev => ({
                        ...prev,
                        user: JSON.parse(savedUser),
                        isLoggedIn: true,
                        isAppReady: true
                    }));
                } else {
                    setState(prev => ({ ...prev, isAppReady: true }));
                }
            } catch (e) {
                console.error('Failed to load auth state', e);
                setState(prev => ({ ...prev, isAppReady: true }));
            }
        };
        checkAuth();
    }, []);

    const setLoggedIn = async (value: boolean) => {
        if (!value) {
            await AsyncStorage.removeItem(AUTH_KEY);
            setState(prev => ({ ...prev, isLoggedIn: false, user: null }));
        } else {
            setState(prev => ({ ...prev, isLoggedIn: true }));
        }
    };

    const setUser = async (user: any) => {
        if (user) {
            await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(user));
        }
        setState(prev => ({ ...prev, user }));
    };

    const value: AppContextType = {
        ...state,
        setUser,
        setLoggedIn,
        setLoading: (isLoading: boolean) => setState((prev) => ({ ...prev, isLoading })),
        setError: (error: string | null) => setState((prev) => ({ ...prev, error })),
        setIsFromCache: (isFromCache: boolean) => setState((prev) => ({ ...prev, isFromCache })),
        clearAll: async () => {
            await AsyncStorage.removeItem(AUTH_KEY);
            setState({ ...initialState, isAppReady: true });
        },
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext должен быть без провайдера');
    }
    return context;
}
