import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import type { AppNavigation } from '../../../core/types/navigation';
import { StatusPill } from '../../../shared/components/StatusPill';
import { Screen } from '../../../shared/layouts/Screen';
import { useAuthStore } from '../../auth/state/authStore';
import { DashboardTile } from '../components/DashboardTile';
import { useHomeDashboard } from '../hooks/useHomeDashboard';

export function HomeDashboardScreen() {
  const navigation = useNavigation<AppNavigation>();
  const user = useAuthStore((state) => state.user);
  const { actions } = useHomeDashboard();

  return (
    <Screen>
      <View style={styles.header}>
        <StatusPill label="Privacy mode on" tone="safe" />
        <Text style={styles.title}>Hi, {user?.alias ?? 'traveler'}</Text>
        <Text style={styles.subtitle}>Share only what expires. Keep routes, chats, and payments contained.</Text>
      </View>
      <View style={styles.grid}>
        {actions.map((action) => (
          <DashboardTile
            action={action}
            key={action.label}
            onPress={() => navigation.navigate(action.route)}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 10,
  },
  title: {
    color: colors.white,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.cloud,
    lineHeight: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
