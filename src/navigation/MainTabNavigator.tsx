import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainScreen } from '../screens/MainScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { TeamsScreen } from '../screens/TeamsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { MatchDetailsScreen } from '../screens/MatchDetailsScreen';
import { LayoutGrid, Search, Users, User } from 'lucide-react-native';
import { theme } from '../theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MatchesStack = () => (
    <Stack.Navigator
        screenOptions={{
            headerStyle: {
                backgroundColor: theme.colors.primary,
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
                fontWeight: 'bold',
            },
        }}
    >
        <Stack.Screen name="MatchesList" component={MainScreen} options={{ title: 'Матчи' }} />
        <Stack.Screen name="MatchDetails" component={MatchDetailsScreen} options={{ title: 'Детали матча' }} />
    </Stack.Navigator>
);

export const MainTabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.colors.white,
                    borderTopColor: theme.colors.primary + '22',
                }
            }}
        >
            <Tab.Screen
                name="MatchesTab"
                component={MatchesStack}
                options={{
                    tabBarLabel: 'Матчи',
                    tabBarIcon: ({ color, size }) => <LayoutGrid color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="SearchTab"
                component={SearchScreen}
                options={{
                    tabBarLabel: 'Поиск',
                    headerShown: true,
                    title: 'Поиск',
                    headerStyle: { backgroundColor: theme.colors.primary },
                    headerTintColor: '#fff',
                    tabBarIcon: ({ color, size }) => <Search color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="TeamsTab"
                component={TeamsScreen}
                options={{
                    tabBarLabel: 'Команды',
                    headerShown: true,
                    title: 'Команды',
                    headerStyle: { backgroundColor: theme.colors.primary },
                    headerTintColor: '#fff',
                    tabBarIcon: ({ color, size }) => <Users color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Профиль',
                    headerShown: true,
                    title: 'Профиль',
                    headerStyle: { backgroundColor: theme.colors.primary },
                    headerTintColor: '#fff',
                    tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
                }}
            />
        </Tab.Navigator>
    );
};
