import { Router } from 'express';

import { validateBody } from '../../core/middleware/validateRequest.js';
import type { MessagingController } from './messaging.controller.js';
import { encryptedMessageSchema } from './messaging.validation.js';

export function createMessagingRouter(controller: MessagingController) {
  const router = Router();
  router.get('/rooms', controller.rooms);
  router.get('/rooms/:roomId/messages', controller.messages);
  router.post('/rooms/:roomId/messages', validateBody(encryptedMessageSchema), controller.createMessage);
  return router;
}

