import { env } from '../config/env';

export interface WebSocketMessage {
  type: string;
  payload: Record<string, unknown>;
}

export interface RealtimeClient {
  connect(token: string): WebSocket;
}

export class NativeRealtimeClient implements RealtimeClient {
  connect(token: string): WebSocket {
    return new WebSocket(`${env.wsBaseUrl}/chat?token=${encodeURIComponent(token)}`);
  }
}

