import type { CryptoProvider, EncryptedPayload, KeyPair } from '../../../core/security/cryptoProvider';
import type { KeyManager } from '../../../core/security/keyManager';
import type { MessagingRepository } from '../repository/messagingRepository';
import { MessagingServiceImpl } from './messagingService';
import type { ChatMessage, ChatRoom } from '../types';
import type { EncryptedEnvelope } from '@safe-accross/shared';

const savedMessage: ChatMessage = {
  id: 'message-1',
  roomId: 'room-1',
  senderAlias: 'quiet_route',
  ciphertext: 'ciphertext',
  nonce: 'nonce',
  keyVersion: 1,
  expiresAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
};

class FakeKeyManager implements KeyManager {
  async getOrCreateKeyPair(): Promise<KeyPair> {
    return { publicKey: 'public', secretKey: 'secret' };
  }

  async clearKeys(): Promise<void> {
    return undefined;
  }
}

class FakeCryptoProvider implements CryptoProvider {
  createKeyPair(): KeyPair {
    return { publicKey: 'public', secretKey: 'secret' };
  }

  encryptForRecipient(): EncryptedPayload {
    return { ciphertext: 'ciphertext', nonce: 'nonce' };
  }

  decryptFromSender(): string {
    return 'plain';
  }

  randomToken(): string {
    return 'token';
  }
}

class FakeMessagingRepository implements MessagingRepository {
  sentEnvelope?: EncryptedEnvelope;

  async rooms(): Promise<ChatRoom[]> {
    return [];
  }

  async messages(): Promise<ChatMessage[]> {
    return [];
  }

  async send(_roomId: string, envelope: EncryptedEnvelope): Promise<ChatMessage> {
    this.sentEnvelope = envelope;
    return savedMessage;
  }
}

describe('MessagingServiceImpl', () => {
  it('encrypts plaintext before repository storage', async () => {
    const repository = new FakeMessagingRepository();
    const service = new MessagingServiceImpl(repository, new FakeKeyManager(), new FakeCryptoProvider());

    await service.sendEncryptedMessage({
      roomId: 'room-1',
      recipientPublicKey: 'recipient',
      plaintext: 'hello',
      expiresAt: '2026-05-24T12:00:00.000Z',
    });

    expect(repository.sentEnvelope).toEqual({
      ciphertext: 'ciphertext',
      nonce: 'nonce',
      keyVersion: 1,
      expiresAt: '2026-05-24T12:00:00.000Z',
    });
  });
});

