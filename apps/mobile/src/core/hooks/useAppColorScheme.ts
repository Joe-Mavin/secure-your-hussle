import { useColorScheme } from 'react-native';

export function useAppColorScheme(): 'light' | 'dark' {
  return useColorScheme() ?? 'dark';
}

