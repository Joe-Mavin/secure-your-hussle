import type { ApiResponse, EncryptedEnvelope } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { ChatMessage, ChatRoom } from '../types';

export class MessagingApi {
  constructor(private readonly httpClient: HttpClient) {}

  rooms(): Promise<ApiResponse<ChatRoom[]>> {
    return this.httpClient.get<ChatRoom[]>('/messages/rooms');
  }

  messages(roomId: string): Promise<ApiResponse<ChatMessage[]>> {
    return this.httpClient.get<ChatMessage[]>(`/messages/rooms/${roomId}/messages`);
  }

  send(roomId: string, envelope: EncryptedEnvelope): Promise<ApiResponse<ChatMessage>> {
    return this.httpClient.post<ChatMessage, EncryptedEnvelope>(`/messages/rooms/${roomId}/messages`, envelope);
  }
}
