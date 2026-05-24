import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ROUTES } from '../../../core/constants/routes';
import { colors } from '../../../core/theme/colors';
import type { AppNavigation } from '../../../core/types/navigation';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ErrorBanner } from '../../../shared/components/ErrorBanner';
import { Screen } from '../../../shared/layouts/Screen';
import { PrivacyNotice } from '../../../shared/widgets/PrivacyNotice';
import { AuthHeader } from '../components/AuthHeader';
import { useAuth } from '../hooks/useAuth';

export function SignUpScreen() {
  const navigation = useNavigation<AppNavigation>();
  const { register } = useAuth();
  const [alias, setAlias] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Screen>
      <AuthHeader
        title="Create alias"
        subtitle="Start with a username, encrypted keys, and safety defaults. No real names."
      />
      <View style={styles.form}>
        <AppTextInput label="Alias" value={alias} onChangeText={setAlias} placeholder="quiet_route" />
        <AppTextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Minimum 12 characters"
        />
        <PrivacyNotice text="By continuing, you accept privacy-first defaults: minimal retention, encrypted local secrets, and temporary sharing." />
        <ErrorBanner message={register.error instanceof Error ? register.error.message : undefined} />
        <AppButton
          disabled={register.isPending}
          label={register.isPending ? 'Creating...' : 'Create account'}
          onPress={() => register.mutate({ alias, password, acceptedPrivacyPolicy: true })}
        />
      </View>
      <Pressable onPress={() => navigation.navigate(ROUTES.login)}>
        <Text style={styles.link}>I already have an alias</Text>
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

