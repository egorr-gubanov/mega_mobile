import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ViewProps,
  TouchableOpacityProps,
  TextProps,
  TextInputProps
} from 'react-native';
import { theme } from '../../theme';

export const Container: React.FC<ViewProps> = ({ style, ...props }) => (
  <View style={[styles.container, style]} {...props} />
);

export const Card: React.FC<ViewProps> = ({ style, ...props }) => (
  <View style={[styles.card, style]} {...props} />
);

export const AppButton: React.FC<TouchableOpacityProps> = ({ children, style, ...props }) => (
  <TouchableOpacity style={[styles.button, style]} activeOpacity={0.7} {...props}>
    {children}
  </TouchableOpacity>
);

export const ButtonText: React.FC<TextProps> = ({ style, ...props }) => (
  <Text style={[styles.buttonText, style]} {...props} />
);

export const AppInput: React.FC<TextInputProps> = ({ style, ...props }) => (
  <TextInput
    style={[styles.input, style]}
    placeholderTextColor={theme.colors.grey}
    {...props}
  />
);

export const Title: React.FC<TextProps> = ({ style, ...props }) => (
  <Text style={[styles.title, style]} {...props} />
);

export const Description: React.FC<TextProps> = ({ style, ...props }) => (
  <Text style={[styles.description, style]} {...props} />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.m,
    backgroundColor: theme.colors.background,
  },
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.l,
    marginBottom: theme.spacing.m,
    // iOS Shadow
    shadowColor: theme.colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    // Android Shadow
    elevation: 3,
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.round,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
    color: theme.colors.text,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.s,
  },
  description: {
    fontSize: 14,
    color: theme.colors.grey,
  },
});
