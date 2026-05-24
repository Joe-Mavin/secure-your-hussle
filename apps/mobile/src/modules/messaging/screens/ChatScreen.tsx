import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import { colors } from '../../../core/theme/colors';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ErrorBanner } from '../../../shared/components/ErrorBanner';
import { Screen } from '../../../shared/layouts/Screen';
import { MessageBubble } from '../components/MessageBubble';
import { useChat } from '../hooks/useChat';

const demoRoomId = '00000000-0000-4000-8000-000000000001';
const demoRecipientPublicKey = 'g+T4QfNSkjybucrM9v4kNVnS0C0Loy0JSn4Vw8V9RBk=';

export function ChatScreen() {
  const [text, setText] = useState('');
  const { messages, send } = useChat(demoRoomId, demoRecipientPublicKey);

  return (
    <Screen scroll={false}>
      <View style={styles.wrap}>
        <View style={styles.header}>
          <Text style={styles.title}>Encrypted chat</Text>
          <Text style={styles.subtitle}>The API stores ciphertext envelopes, not readable message bodies.</Text>
        </View>
        <FlatList
          data={messages.data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No temporary messages yet.</Text>}
        />
        <View style={styles.composer}>
          <AppTextInput label="Message" value={text} onChangeText={setText} placeholder="Write privately" />
          <ErrorBanner message={send.error instanceof Error ? send.error.message : undefined} />
          <AppButton
            disabled={!text.trim() || send.isPending}
            label="Encrypt and send"
            onPress={() => {
              send.mutate(text);
              setText('');
            }}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    padding: 20,
  },
  header: {
    gap: 8,
    marginBottom: 12,
  },
  title: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.cloud,
  },
  list: {
    paddingBottom: 16,
  },
  empty: {
    color: colors.cloud,
    textAlign: 'center',
    marginTop: 40,
  },
  composer: {
    gap: 10,
  },
});

