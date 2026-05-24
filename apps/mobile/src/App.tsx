import 'react-native-get-random-values';

import { NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';

import { AppNavigator } from './core/navigation/AppNavigator';
import { queryClient } from './core/services/queryClient';
import { useAppColorScheme } from './core/hooks/useAppColorScheme';
import { darkNavigationTheme, lightNavigationTheme } from './core/theme/theme';

export default function App() {
  const colorScheme = useAppColorScheme();
  const navigationTheme = colorScheme === 'dark' ? darkNavigationTheme : lightNavigationTheme;

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer theme={navigationTheme}>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <AppNavigator />
      </NavigationContainer>
    </QueryClientProvider>
  );
}

