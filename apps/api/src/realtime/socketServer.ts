import type { Server } from 'node:http';

import { WebSocketServer } from 'ws';

import type { AppContainer } from '../container.js';

export function attachRealtimeServer(server: Server, container: AppContainer): void {
  const wss = new WebSocketServer({ server, path: '/realtime/chat' });

  wss.on('connection', (socket, request) => {
    const url = new URL(request.url ?? '', 'http://localhost');
    const token = url.searchParams.get('token');

    if (!token) {
      socket.close(1008, 'Missing token');
      return;
    }

    try {
      container.tokenService.verifyAccessToken(token);
    } catch {
      socket.close(1008, 'Invalid token');
      return;
    }

    socket.on('message', (message) => {
      // Chat payloads are already encrypted envelopes; the gateway only relays them.
      socket.send(message.toString());
    });
  });
}

