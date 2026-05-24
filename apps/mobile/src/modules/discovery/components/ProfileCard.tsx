import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { StatusPill } from '../../../shared/components/StatusPill';
import type { DiscoveryProfile } from '../types';

interface ProfileCardProps {
  profile: DiscoveryProfile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{profile.alias.slice(0, 2).toUpperCase()}</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.alias}>{profile.alias}</Text>
        <Text style={styles.meta}>Reputation {profile.reputationScore}</Text>
        <StatusPill label={profile.verificationLevel} tone="safe" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
    backgroundColor: colors.charcoal,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.teal,
  },
  avatarText: {
    color: colors.ink,
    fontWeight: '800',
  },
  copy: {
    flex: 1,
    gap: 6,
  },
  alias: {
    color: colors.white,
    fontSize: 17,
    fontWeight: '800',
  },
  meta: {
    color: colors.cloud,
  },
});

