import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import { colors } from './colors';

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const darkNavigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.ink,
    card: colors.charcoal,
    primary: colors.green,
    text: colors.white,
    border: colors.slate,
    notification: colors.coral,
  },
};

export const lightNavigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.mist,
    card: colors.white,
    primary: colors.blue,
    text: colors.ink,
    border: colors.cloud,
    notification: colors.coral,
  },
};

