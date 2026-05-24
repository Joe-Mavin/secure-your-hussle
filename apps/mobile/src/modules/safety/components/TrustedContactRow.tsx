import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import type { TrustedContact } from '../types';

interface TrustedContactRowProps {
  contact: TrustedContact;
}

export function TrustedContactRow({ contact }: TrustedContactRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.alias}>{contact.alias}</Text>
      <Text style={styles.meta}>{contact.channel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderRadius: 8,
    padding: 12,
    backgroundColor: colors.charcoal,
  },
  alias: {
    color: colors.white,
    fontWeight: '800',
  },
  meta: {
    color: colors.cloud,
    marginTop: 4,
  },
});

