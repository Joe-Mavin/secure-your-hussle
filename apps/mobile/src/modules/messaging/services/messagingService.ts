import type { EncryptedEnvelope } from '@safe-accross/shared';

import type { CryptoProvider } from '../../../core/security/cryptoProvider';
import type { KeyManager } from '../../../core/security/keyManager';
import type { MessagingRepository } from '../repository/messagingRepository';
import type { ChatMessage, ChatRoom, SendMessageInput } from '../types';

export interface MessagingService {
  rooms(): Promise<ChatRoom[]>;
  messages(roomId: string): Promise<ChatMessage[]>;
  sendEncryptedMessage(input: SendMessageInput): Promise<ChatMessage>;
}

export class MessagingServiceImpl implements MessagingService {
  constructor(
    private readonly repository: MessagingRepository,
    private readonly keyManager: KeyManager,
    private readonly cryptoProvider: CryptoProvider,
  ) {}

  rooms(): Promise<ChatRoom[]> {
    return this.repository.rooms();
  }

  messages(roomId: string): Promise<ChatMessage[]> {
    return this.repository.messages(roomId);
  }

  async sendEncryptedMessage(input: SendMessageInput): Promise<ChatMessage> {
    const keyPair = await this.keyManager.getOrCreateKeyPair();
    const encrypted = this.cryptoProvider.encryptForRecipient(
      input.plaintext,
      input.recipientPublicKey,
      keyPair.secretKey,
    );
    const envelope: EncryptedEnvelope = {
      ...encrypted,
      keyVersion: 1,
      expiresAt: input.expiresAt,
    };
    return this.repository.send(input.roomId, envelope);
  }
}

