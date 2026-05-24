import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';

interface AvatarPickerProps {
  avatarUrl?: string;
  onPick: () => void;
}

export function AvatarPicker({ avatarUrl, onPick }: AvatarPickerProps) {
  return (
    <Pressable onPress={onPick} style={styles.wrap}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{avatarUrl ? 'IMG' : 'A'}</Text>
      </View>
      <Text style={styles.text}>Use a no-face avatar or abstract image</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.slate,
    padding: 18,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.teal,
  },
  avatarText: {
    color: colors.ink,
    fontWeight: '800',
  },
  text: {
    color: colors.cloud,
  },
});

