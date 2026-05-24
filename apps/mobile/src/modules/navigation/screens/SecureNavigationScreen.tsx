import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { AppButton } from '../../../shared/components/AppButton';
import { ErrorBanner } from '../../../shared/components/ErrorBanner';
import { Screen } from '../../../shared/layouts/Screen';
import { PrivacyNotice } from '../../../shared/widgets/PrivacyNotice';
import { RouteTokenCard } from '../components/RouteTokenCard';
import { useSecureRoute } from '../hooks/useSecureRoute';

export function SecureNavigationScreen() {
  const { createShare } = useSecureRoute();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Secure navigation</Text>
        <Text style={styles.subtitle}>Generate a controlled route token that expires automatically.</Text>
      </View>
      <PrivacyNotice text="Location is reduced to a configured precision and the route token can be revoked server-side." />
      <ErrorBanner message={createShare.error instanceof Error ? createShare.error.message : undefined} />
      <AppButton
        disabled={createShare.isPending}
        label={createShare.isPending ? 'Generating...' : 'Create 30 minute route token'}
        onPress={() => createShare.mutate()}
      />
      <RouteTokenCard share={createShare.data} />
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

