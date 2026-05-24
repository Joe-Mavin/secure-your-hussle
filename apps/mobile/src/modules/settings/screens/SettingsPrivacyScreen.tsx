import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { AppButton } from '../../../shared/components/AppButton';
import { Screen } from '../../../shared/layouts/Screen';
import { PrivacyToggle } from '../components/PrivacyToggle';
import { usePrivacySettings } from '../hooks/usePrivacySettings';
import type { PrivacySettings } from '../types';

export function SettingsPrivacyScreen() {
  const { localPrivacy, privacy, updatePrivacy } = usePrivacySettings();
  const [draft, setDraft] = useState<PrivacySettings>(localPrivacy);

  useEffect(() => {
    if (privacy.data) {
      setDraft(privacy.data);
    }
  }, [privacy.data]);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Settings & privacy</Text>
        <Text style={styles.subtitle}>Control retention, visibility, and session defaults.</Text>
      </View>
      <PrivacyToggle
        label="Hide discovery distance"
        value={draft.hideDiscoveryDistance}
        onValueChange={(hideDiscoveryDistance) => setDraft({ ...draft, hideDiscoveryDistance })}
      />
      <PrivacyToggle
        label="Allow screenshots"
        value={draft.allowScreenshots}
        onValueChange={(allowScreenshots) => setDraft({ ...draft, allowScreenshots })}
      />
      <PrivacyToggle
        label="Dark mode"
        value={draft.darkMode}
        onValueChange={(darkMode) => setDraft({ ...draft, darkMode })}
      />
      <AppButton
        disabled={updatePrivacy.isPending}
        label="Save privacy settings"
        onPress={() => updatePrivacy.mutate(draft)}
      />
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

