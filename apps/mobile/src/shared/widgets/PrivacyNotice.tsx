import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../core/theme/colors';

interface PrivacyNoticeProps {
  text: string;
}

export function PrivacyNotice({ text }: PrivacyNoticeProps) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 8,
    padding: 14,
    backgroundColor: colors.slate,
  },
  text: {
    color: colors.cloud,
    lineHeight: 20,
  },
});

