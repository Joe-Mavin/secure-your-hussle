import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.brand}>Safe Accross</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 10,
    marginTop: 32,
  },
  brand: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
  },
  title: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.cloud,
    lineHeight: 22,
  },
});

