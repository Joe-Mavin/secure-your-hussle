import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';
import type { ChatMessage } from '../types';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <View style={styles.bubble}>
      <Text style={styles.sender}>{message.senderAlias}</Text>
      <Text style={styles.text}>Encrypted message envelope</Text>
      <Text style={styles.meta}>Expires {new Date(message.expiresAt).toLocaleTimeString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: colors.charcoal,
  },
  sender: {
    color: colors.green,
    fontWeight: '800',
    marginBottom: 4,
  },
  text: {
    color: colors.white,
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 6,
  },
});

