import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../core/theme/colors';

interface StatusPillProps {
  label: string;
  tone?: 'safe' | 'warning' | 'muted';
}

export function StatusPill({ label, tone = 'muted' }: StatusPillProps) {
  return (
    <View style={[styles.pill, styles[tone]]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  safe: {
    backgroundColor: colors.green,
  },
  warning: {
    backgroundColor: colors.amber,
  },
  muted: {
    backgroundColor: colors.slate,
  },
  label: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
});

