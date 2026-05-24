import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import type { CreatedRouteShare } from '../types';

interface RouteTokenCardProps {
  share?: CreatedRouteShare;
}

export function RouteTokenCard({ share }: RouteTokenCardProps) {
  if (!share) {
    return null;
  }

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Temporary token</Text>
      <Text selectable style={styles.token}>
        {share.token}
      </Text>
      <Text style={styles.meta}>Expires {new Date(share.expiresAt).toLocaleTimeString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 14,
    backgroundColor: colors.charcoal,
  },
  label: {
    color: colors.green,
    fontWeight: '800',
  },
  token: {
    color: colors.white,
    marginTop: 8,
  },
  meta: {
    color: colors.cloud,
    marginTop: 8,
  },
});

