import type { ChatMessage } from '../types';

export type ChatMessageDto = ChatMessage;

export function toChatMessage(dto: ChatMessageDto): ChatMessage {
  return dto;
}
