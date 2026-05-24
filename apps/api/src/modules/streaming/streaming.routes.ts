import { Router } from 'express';

import { validateBody } from '../../core/middleware/validateRequest.js';
import type { StreamingController } from './streaming.controller.js';
import { createLiveSessionSchema } from './streaming.validation.js';

export function createStreamingRouter(controller: StreamingController) {
  const router = Router();
  router.get('/sessions', controller.list);
  router.post('/sessions', validateBody(createLiveSessionSchema), controller.create);
  return router;
}

