import { Router } from 'express';

import { validateBody } from '../../core/middleware/validateRequest.js';
import type { NavigationController } from './navigation.controller.js';
import { createRouteSchema } from './navigation.validation.js';

export function createNavigationRouter(controller: NavigationController) {
  const router = Router();
  router.post('/routes', validateBody(createRouteSchema), controller.createRoute);
  return router;
}

