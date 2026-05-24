import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { AppButton } from '../../../shared/components/AppButton';
import { Screen } from '../../../shared/layouts/Screen';
import { PrivacyNotice } from '../../../shared/widgets/PrivacyNotice';
import { LiveSessionCard } from '../components/LiveSessionCard';
import { useStreaming } from '../hooks/useStreaming';
import type { LiveSession } from '../types';

const modes: LiveSession['privacyMode'][] = ['audio_first', 'blurred_video', 'video'];

export function LiveSessionsScreen() {
  const { privacyMode, setPrivacyMode, sessions, create } = useStreaming();

  return (
    <Screen scroll={false}>
      <View style={styles.wrap}>
        <View style={styles.header}>
          <Text style={styles.title}>Live sessions</Text>
          <Text style={styles.subtitle}>Premium one-on-one sessions with explicit privacy modes.</Text>
        </View>
        <PrivacyNotice text="Recording is off by default. Join tokens expire and can be scoped by payment status." />
        <View style={styles.segment}>
          {modes.map((mode) => (
            <Pressable
              key={mode}
              onPress={() => setPrivacyMode(mode)}
              style={[styles.segmentButton, privacyMode === mode ? styles.selected : undefined]}
            >
              <Text style={styles.segmentText}>{mode.replace('_', ' ')}</Text>
            </Pressable>
          ))}
        </View>
        <AppButton label="Create private session" onPress={() => create.mutate()} />
        <FlatList
          data={sessions.data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <LiveSessionCard session={item} />}
          ListEmptyComponent={<Text style={styles.empty}>No sessions yet.</Text>}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    padding: 20,
    gap: 14,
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
  segment: {
    flexDirection: 'row',
    gap: 8,
  },
  segmentButton: {
    flex: 1,
    borderRadius: 8,
    padding: 10,
    backgroundColor: colors.slate,
  },
  selected: {
    backgroundColor: colors.green,
  },
  segmentText: {
    color: colors.ink,
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 12,
  },
  empty: {
    color: colors.cloud,
    textAlign: 'center',
    marginTop: 30,
  },
});

