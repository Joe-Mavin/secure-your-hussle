import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../../../core/theme/colors';
import type { DashboardAction } from '../types';

interface DashboardTileProps {
  action: DashboardAction;
  onPress: () => void;
}

export function DashboardTile({ action, onPress }: DashboardTileProps) {
  return (
    <Pressable onPress={onPress} style={[styles.tile, styles[action.tone]]}>
      <Text style={styles.label}>{action.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: '48%',
    minHeight: 92,
    borderRadius: 8,
    justifyContent: 'flex-end',
    padding: 14,
    marginBottom: 12,
  },
  primary: {
    backgroundColor: colors.green,
  },
  danger: {
    backgroundColor: colors.coral,
  },
  neutral: {
    backgroundColor: colors.slate,
  },
  label: {
    color: colors.ink,
    fontWeight: '800',
    fontSize: 16,
  },
});

