import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ROUTES } from '../../../core/constants/routes';
import type { AppNavigation } from '../../../core/types/navigation';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ErrorBanner } from '../../../shared/components/ErrorBanner';
import { Screen } from '../../../shared/layouts/Screen';
import { PrivacyNotice } from '../../../shared/widgets/PrivacyNotice';
import { colors } from '../../../core/theme/colors';
import { AuthHeader } from '../components/AuthHeader';
import { useAuth } from '../hooks/useAuth';

export function LoginScreen() {
  const navigation = useNavigation<AppNavigation>();
  const { login } = useAuth();
  const [alias, setAlias] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Screen>
      <AuthHeader
        title="Welcome back"
        subtitle="Use your alias to return without exposing your real-world identity."
      />
      <View style={styles.form}>
        <AppTextInput label="Alias" value={alias} onChangeText={setAlias} placeholder="shadow_path" />
        <AppTextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Minimum 12 characters"
        />
        <ErrorBanner message={login.error instanceof Error ? login.error.message : undefined} />
        <AppButton
          disabled={login.isPending}
          label={login.isPending ? 'Checking...' : 'Log in'}
          onPress={() => login.mutate({ alias, password })}
        />
      </View>
      <PrivacyNotice text="No real name is required. Store only the details you are comfortable using for safety workflows." />
      <Pressable onPress={() => navigation.navigate(ROUTES.signUp)}>
        <Text style={styles.link}>Create an anonymous profile</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 14,
  },
  link: {
    color: colors.green,
    fontWeight: '700',
    textAlign: 'center',
  },
});

