import { Router } from 'express';

import { validateBody } from '../../core/middleware/validateRequest.js';
import type { SafetyController } from './safety.controller.js';
import { triggerSosSchema } from './safety.validation.js';

export function createSafetyRouter(controller: SafetyController) {
  const router = Router();
  router.post('/sos', validateBody(triggerSosSchema), controller.triggerSos);
  router.get('/trusted-contacts', controller.contacts);
  return router;
}

