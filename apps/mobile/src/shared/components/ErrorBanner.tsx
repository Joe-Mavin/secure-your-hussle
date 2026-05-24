import { StyleSheet, Text } from 'react-native';

import { colors } from '../../core/theme/colors';

interface ErrorBannerProps {
  message?: string;
}

export function ErrorBanner({ message }: ErrorBannerProps) {
  if (!message) {
    return null;
  }

  return <Text style={styles.banner}>{message}</Text>;
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 8,
    padding: 12,
    color: colors.white,
    backgroundColor: colors.coral,
  },
});

