import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../../core/theme/colors';

interface AppButtonProps {
  label: string;
  tone?: 'primary' | 'danger' | 'neutral';
  onPress: () => void;
  disabled?: boolean;
}

export function AppButton({ label, tone = 'primary', onPress, disabled = false }: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[tone],
        disabled ? styles.disabled : undefined,
        pressed ? styles.pressed : undefined,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  primary: {
    backgroundColor: colors.green,
  },
  danger: {
    backgroundColor: colors.coral,
  },
  neutral: {
    backgroundColor: colors.slate,
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    color: colors.ink,
    fontWeight: '700',
    fontSize: 15,
  },
});

