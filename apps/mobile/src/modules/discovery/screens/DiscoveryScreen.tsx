import { FlatList, StyleSheet, Switch, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { Screen } from '../../../shared/layouts/Screen';
import { ProfileCard } from '../components/ProfileCard';
import { useDiscovery } from '../hooks/useDiscovery';

export function DiscoveryScreen() {
  const { filters, setVerifiedOnly, profiles } = useDiscovery();

  return (
    <Screen scroll={false}>
      <View style={styles.wrap}>
        <View style={styles.header}>
          <Text style={styles.title}>Browse</Text>
          <Text style={styles.subtitle}>Public-safe aliases only. No exact location shown.</Text>
          <View style={styles.filterRow}>
            <Text style={styles.filterLabel}>Verified only</Text>
            <Switch value={filters.verifiedOnly} onValueChange={setVerifiedOnly} />
          </View>
        </View>
        <FlatList
          data={profiles.data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProfileCard profile={item} />}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No profiles found yet.</Text>}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    padding: 20,
  },
  header: {
    gap: 10,
    marginBottom: 14,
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
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterLabel: {
    color: colors.white,
    fontWeight: '700',
  },
  list: {
    paddingBottom: 24,
  },
  empty: {
    color: colors.cloud,
    textAlign: 'center',
    marginTop: 40,
  },
});

