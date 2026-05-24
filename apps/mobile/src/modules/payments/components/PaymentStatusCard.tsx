import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { StatusPill } from '../../../shared/components/StatusPill';
import type { PaymentStatus } from '../types';

interface PaymentStatusCardProps {
  payment?: PaymentStatus;
}

export function PaymentStatusCard({ payment }: PaymentStatusCardProps) {
  if (!payment) {
    return null;
  }

  return (
    <View style={styles.card}>
      <StatusPill label={payment.status} tone={payment.status === 'paid' ? 'safe' : 'warning'} />
      <Text style={styles.text}>Payment ID: {payment.paymentId}</Text>
      {payment.checkoutRequestId ? <Text style={styles.text}>Checkout: {payment.checkoutRequestId}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
    borderRadius: 8,
    padding: 14,
    backgroundColor: colors.charcoal,
  },
  text: {
    color: colors.cloud,
  },
});

