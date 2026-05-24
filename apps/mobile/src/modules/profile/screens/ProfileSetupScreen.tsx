import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ErrorBanner } from '../../../shared/components/ErrorBanner';
import { Screen } from '../../../shared/layouts/Screen';
import { AvatarPicker } from '../components/AvatarPicker';
import { useProfile } from '../hooks/useProfile';

export function ProfileSetupScreen() {
  const { updateProfile } = useProfile();
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Profile setup</Text>
        <Text style={styles.subtitle}>Optional details only. Keep it anonymous and recognizable to trusted people.</Text>
      </View>
      <AvatarPicker avatarUrl={avatarUrl} onPick={() => setAvatarUrl('local://abstract-avatar')} />
      <AppTextInput label="Short anonymous bio" value={bio} onChangeText={setBio} placeholder="Careful night commuter" />
      <ErrorBanner message={updateProfile.error instanceof Error ? updateProfile.error.message : undefined} />
      <AppButton
        disabled={updateProfile.isPending}
        label="Save profile"
        onPress={() => updateProfile.mutate({ bio, avatarUrl })}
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
    lineHeight: 22,
  },
});

