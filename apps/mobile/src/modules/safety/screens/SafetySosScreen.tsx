import { FlatList, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { AppButton } from '../../../shared/components/AppButton';
import { ErrorBanner } from '../../../shared/components/ErrorBanner';
import { Screen } from '../../../shared/layouts/Screen';
import { PrivacyNotice } from '../../../shared/widgets/PrivacyNotice';
import { TrustedContactRow } from '../components/TrustedContactRow';
import { useSafety } from '../hooks/useSafety';

export function SafetySosScreen() {
  const { contacts, triggerSos } = useSafety();

  return (
    <Screen scroll={false}>
      <View style={styles.wrap}>
        <View style={styles.header}>
          <Text style={styles.title}>Safety / SOS</Text>
          <Text style={styles.subtitle}>Alert trusted contacts with temporary context.</Text>
        </View>
        <PrivacyNotice text="SOS data is time-limited and should be reviewed after every incident." />
        <ErrorBanner message={triggerSos.error instanceof Error ? triggerSos.error.message : undefined} />
        <AppButton
          tone="danger"
          disabled={triggerSos.isPending}
          label={triggerSos.isPending ? 'Sending alert...' : 'Hold-style panic trigger'}
          onPress={() => triggerSos.mutate()}
        />
        <Text style={styles.section}>Trusted contacts</Text>
        <FlatList
          data={contacts.data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TrustedContactRow contact={item} />}
          ListEmptyComponent={<Text style={styles.empty}>Add at least one trusted contact before launch.</Text>}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    gap: 14,
    padding: 20,
  },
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
  section: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  empty: {
    color: colors.cloud,
    textAlign: 'center',
    marginTop: 30,
  },
});

