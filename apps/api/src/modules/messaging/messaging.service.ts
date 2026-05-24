import type { MessagingRepository } from './messaging.repository.js';
import type { ChatMessage, ChatRoom, CreateMessageInput } from './messaging.types.js';

export class MessagingService {
  constructor(private readonly repository: MessagingRepository) {}

  rooms(userId: string): Promise<ChatRoom[]> {
    return this.repository.rooms(userId);
  }

  messages(roomId: string): Promise<ChatMessage[]> {
    return this.repository.messages(roomId);
  }

  createMessage(input: CreateMessageInput): Promise<ChatMessage> {
    return this.repository.createMessage(input);
  }
}

