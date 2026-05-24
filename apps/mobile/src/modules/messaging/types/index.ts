import type { EncryptedEnvelope } from '@safe-accross/shared';

export interface ChatRoom {
  id: string;
  alias: string;
  recipientPublicKey: string;
}

export interface ChatMessage extends EncryptedEnvelope {
  id: string;
  roomId: string;
  senderAlias: string;
  createdAt: string;
}

export interface SendMessageInput {
  roomId: string;
  recipientPublicKey: string;
  plaintext: string;
  expiresAt: string;
}

