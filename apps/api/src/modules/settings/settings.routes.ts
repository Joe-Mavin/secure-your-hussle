import { Router } from 'express';

import { validateBody } from '../../core/middleware/validateRequest.js';
import type { SettingsController } from './settings.controller.js';
import { privacySettingsSchema } from './settings.validation.js';

export function createSettingsRouter(controller: SettingsController) {
  const router = Router();
  router.get('/privacy', controller.privacy);
  router.put('/privacy', validateBody(privacySettingsSchema), controller.updatePrivacy);
  return router;
}

