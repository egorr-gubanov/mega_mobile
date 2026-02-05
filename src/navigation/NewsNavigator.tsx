import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainScreen } from '../screens/MainScreen';
import { DetailsScreen } from '../screens/DetailsScreen';

export type NewsStackParamList = {
    NewsList: undefined;
    NewsDetails: { id: number; title: string };
};

const Stack = createNativeStackNavigator<NewsStackParamList>();

export const NewsNavigator = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="NewsList"
                component={MainScreen}
                options={{ title: 'Новости' }}
            />
            <Stack.Screen
                name="NewsDetails"
                component={DetailsScreen}
                options={{ title: 'Детали новости' }}
            />
        </Stack.Navigator>
    );
};
