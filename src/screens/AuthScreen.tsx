import React, { useState } from 'react';
import { View, StyleSheet, Image, KeyboardAvoidingView, Platform, Text } from 'react-native';
import { Container, Title, Description, AppInput, AppButton, ButtonText } from '../components/common/UIComponents';
import { useAppContext } from '../store/AppContext';
import { theme } from '../theme';
import { Trophy } from 'lucide-react-native';

export const AuthScreen: React.FC = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const { setLoggedIn, setUser, setLoading } = useAppContext();

    const handleAuth = () => {
        if (!login || !password) {
            alert('Пожалуйста, введите логин и пароль');
            return;
        }

        setLoading(true);
        // Как по ТЗ: не важно какие данные вводятся - всегда должна быть успешна
        setTimeout(async () => {
            const userData = { name: login || 'Егор Романович', login, id: Date.now() };
            await setUser(userData);
            await setLoggedIn(true);
            setLoading(false);
        }, 1000);
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <Container style={styles.center}>
                <View style={styles.logoContainer}>
                    <View style={styles.iconCircle}>
                        <Trophy color={theme.colors.white} size={40} />
                    </View>
                    <Title style={styles.logoTitle}>Футбольные матчи</Title>
                    <Description style={styles.subtitle}>Сделано для МегаОлимпиады ИТМО</Description>
                </View>

                <View style={styles.form}>
                    <AppInput
                        placeholder="Логин"
                        value={login}
                        onChangeText={setLogin}
                        autoCapitalize="none"
                        style={styles.input}
                    />
                    <AppInput
                        placeholder="Пароль"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        style={styles.input}
                    />

                    <AppButton onPress={handleAuth} style={styles.button}>
                        <ButtonText>Войти</ButtonText>
                    </AppButton>

                    <AppButton onPress={handleAuth} style={[styles.button, styles.outline]}>
                        <ButtonText style={styles.outlineText}>Регистрация</ButtonText>
                    </AppButton>
                </View>

                <Text style={styles.footer}>© 2026 SStats.net API</Text>
            </Container>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    center: {
        justifyContent: 'center',
        paddingHorizontal: 30,
        backgroundColor: theme.colors.background,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    logoTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: theme.colors.primary,
    },
    subtitle: {
        color: theme.colors.text,
        opacity: 0.8,
    },
    form: {
        width: '100%',
    },
    input: {
        backgroundColor: theme.colors.white,
        borderColor: theme.colors.primary + '33',
    },
    button: {
        marginTop: 15,
        height: 55,
        justifyContent: 'center',
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
    outlineText: {
        color: theme.colors.primary,
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        alignSelf: 'center',
        color: theme.colors.grey,
        fontSize: 12,
    }
});
