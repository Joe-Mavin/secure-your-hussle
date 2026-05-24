import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ErrorBanner } from '../../../shared/components/ErrorBanner';
import { Screen } from '../../../shared/layouts/Screen';
import { PrivacyNotice } from '../../../shared/widgets/PrivacyNotice';
import { PaymentStatusCard } from '../components/PaymentStatusCard';
import { usePayments } from '../hooks/usePayments';

export function PaymentsScreen() {
  const { initiate, status } = usePayments();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('500');

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Payments</Text>
        <Text style={styles.subtitle}>M-Pesa STK requests are initiated by the backend only.</Text>
      </View>
      <PrivacyNotice text="The app sends the payment intent. Daraja credentials and callback validation stay on the API." />
      <AppTextInput label="M-Pesa phone" value={phoneNumber} onChangeText={setPhoneNumber} placeholder="+2547..." />
      <AppTextInput label="Amount KES" value={amount} onChangeText={setAmount} keyboardType="number-pad" />
      <ErrorBanner message={initiate.error instanceof Error ? initiate.error.message : undefined} />
      <AppButton
        disabled={initiate.isPending}
        label={initiate.isPending ? 'Sending STK...' : 'Pay for premium session'}
        onPress={() =>
          initiate.mutate({
            phoneNumber,
            amountCents: Math.round(Number(amount) * 100),
            purpose: 'premium_live_session',
          })
        }
      />
      <PaymentStatusCard payment={status.data ?? initiate.data} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 8,
  },
  title: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.cloud,
  },
});

