import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';

import { ROUTES } from '../constants/routes';
import { container } from '../services/container';
import { useAuthStore } from '../../modules/auth/state/authStore';
import { ChatScreen } from '../../modules/messaging/screens/ChatScreen';
import { DiscoveryScreen } from '../../modules/discovery/screens/DiscoveryScreen';
import { HomeDashboardScreen } from '../../modules/home/screens/HomeDashboardScreen';
import { LiveSessionsScreen } from '../../modules/streaming/screens/LiveSessionsScreen';
import { LoginScreen } from '../../modules/auth/screens/LoginScreen';
import { PaymentsScreen } from '../../modules/payments/screens/PaymentsScreen';
import { ProfileSetupScreen } from '../../modules/profile/screens/ProfileSetupScreen';
import { SafetySosScreen } from '../../modules/safety/screens/SafetySosScreen';
import { SecureNavigationScreen } from '../../modules/navigation/screens/SecureNavigationScreen';
import { SettingsPrivacyScreen } from '../../modules/settings/screens/SettingsPrivacyScreen';
import { SignUpScreen } from '../../modules/auth/screens/SignUpScreen';
import { SplashScreen } from '../../modules/auth/screens/SplashScreen';

export type RootStackParamList = {
  [ROUTES.splash]: undefined;
  [ROUTES.login]: undefined;
  [ROUTES.signUp]: undefined;
  [ROUTES.profileSetup]: undefined;
  [ROUTES.home]: undefined;
  [ROUTES.discovery]: undefined;
  [ROUTES.chat]: undefined;
  [ROUTES.secureNavigation]: undefined;
  [ROUTES.payments]: undefined;
  [ROUTES.liveSessions]: undefined;
  [ROUTES.settingsPrivacy]: undefined;
  [ROUTES.safetySos]: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { hasBootstrapped, user, setTokens, setBootstrapped } = useAuthStore();

  useEffect(() => {
    let isMounted = true;

    container.authService.restoreSession().then((session) => {
      if (!isMounted) {
        return;
      }
      if (session) {
        setTokens(session.tokens, session.user);
      }
      setBootstrapped(true);
    });

    return () => {
      isMounted = false;
    };
  }, [setBootstrapped, setTokens]);

  if (!hasBootstrapped) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={ROUTES.splash} component={SplashScreen} />
      </Stack.Navigator>
    );
  }

  if (!user) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={ROUTES.login} component={LoginScreen} />
        <Stack.Screen name={ROUTES.signUp} component={SignUpScreen} />
        <Stack.Screen name={ROUTES.profileSetup} component={ProfileSetupScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator
      initialRouteName={ROUTES.home}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name={ROUTES.home} component={HomeDashboardScreen} />
      <Stack.Screen name={ROUTES.discovery} component={DiscoveryScreen} />
      <Stack.Screen name={ROUTES.chat} component={ChatScreen} />
      <Stack.Screen name={ROUTES.secureNavigation} component={SecureNavigationScreen} />
      <Stack.Screen name={ROUTES.payments} component={PaymentsScreen} />
      <Stack.Screen name={ROUTES.liveSessions} component={LiveSessionsScreen} />
      <Stack.Screen name={ROUTES.settingsPrivacy} component={SettingsPrivacyScreen} />
      <Stack.Screen name={ROUTES.safetySos} component={SafetySosScreen} />
    </Stack.Navigator>
  );
}

