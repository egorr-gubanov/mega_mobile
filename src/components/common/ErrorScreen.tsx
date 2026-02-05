import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppButton, ButtonText, Container } from './UIComponents';
import { theme } from '../../theme';

interface ErrorScreenProps {
    message?: string;
    onRetry?: () => void;
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({
    message = 'Произошла ошибка',
    onRetry
}) => (
    <Container style={styles.center}>
        <Text style={styles.errorText}>Ой!</Text>
        <Text style={styles.messageText}>{message}</Text>
        {onRetry && (
            <AppButton onPress={onRetry}>
                <ButtonText>Попробовать снова</ButtonText>
            </AppButton>
        )}
    </Container>
);

const styles = StyleSheet.create({
    center: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: theme.colors.error,
        marginBottom: 8,
    },
    messageText: {
        fontSize: 16,
        textAlign: 'center',
        color: theme.colors.text,
        marginBottom: 24,
    },
});
