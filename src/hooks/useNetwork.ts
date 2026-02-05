import { useState, useEffect } from 'react';
import * as Network from 'expo-network';

export const useNetwork = () => {
    const [isConnected, setIsConnected] = useState<boolean>(true);

    useEffect(() => {
        const checkConnection = async () => {
            try {
                const state = await Network.getNetworkStateAsync();
                setIsConnected(state.isConnected === true || state.isConnected === undefined);
            } catch {
                setIsConnected(true);
            }
        };
        checkConnection();
    }, []);

    return isConnected;
};
