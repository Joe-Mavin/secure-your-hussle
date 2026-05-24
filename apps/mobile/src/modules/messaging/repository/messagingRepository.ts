import type { EncryptedEnvelope } from '@safe-accross/shared';

import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { MessagingApi } from '../api/messagingApi';
import { toChatMessage } from '../models/messageModels';
import type { ChatMessage, ChatRoom } from '../types';

export interface MessagingRepository {
  rooms(): Promise<ChatRoom[]>;
  messages(roomId: string): Promise<ChatMessage[]>;
  send(roomId: string, envelope: EncryptedEnvelope): Promise<ChatMessage>;
}

export class MessagingRepositoryImpl implements MessagingRepository {
  constructor(private readonly api: MessagingApi) {}

  async rooms(): Promise<ChatRoom[]> {
    return unwrapApiResponse(await this.api.rooms());
  }

  async messages(roomId: string): Promise<ChatMessage[]> {
    return unwrapApiResponse(await this.api.messages(roomId)).map(toChatMessage);
  }

  async send(roomId: string, envelope: EncryptedEnvelope): Promise<ChatMessage> {
    return toChatMessage(unwrapApiResponse(await this.api.send(roomId, envelope)));
  }
}

