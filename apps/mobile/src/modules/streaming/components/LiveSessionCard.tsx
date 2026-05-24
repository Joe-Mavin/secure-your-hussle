import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { formatKes } from '../../../shared/helpers/formatCurrency';
import type { LiveSession } from '../types';

interface LiveSessionCardProps {
  session: LiveSession;
}

export function LiveSessionCard({ session }: LiveSessionCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.alias}>{session.hostAlias}</Text>
      <Text style={styles.meta}>{formatKes(session.priceCents)}</Text>
      <Text style={styles.meta}>{session.privacyMode.replace('_', ' ')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
    backgroundColor: colors.charcoal,
  },
  alias: {
    color: colors.white,
    fontSize: 17,
    fontWeight: '800',
  },
  meta: {
    color: colors.cloud,
    marginTop: 6,
  },
});

