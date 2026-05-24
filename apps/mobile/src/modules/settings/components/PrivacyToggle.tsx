import { StyleSheet, Switch, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';

interface PrivacyToggleProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export function PrivacyToggle({ label, value, onValueChange }: PrivacyToggleProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 54,
    borderRadius: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.charcoal,
  },
  label: {
    color: colors.white,
    fontWeight: '700',
  },
});

