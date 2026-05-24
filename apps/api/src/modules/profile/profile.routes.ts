import { Router } from 'express';

import { validateBody } from '../../core/middleware/validateRequest.js';
import type { ProfileController } from './profile.controller.js';
import { profileUpdateSchema } from './profile.validation.js';

export function createProfileRouter(controller: ProfileController) {
  const router = Router();
  router.get('/me', controller.me);
  router.put('/me', validateBody(profileUpdateSchema), controller.update);
  return router;
}

