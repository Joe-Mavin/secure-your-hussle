import { Router } from 'express';

import { validateQuery } from '../../core/middleware/validateRequest.js';
import type { DiscoveryController } from './discovery.controller.js';
import { discoveryQuerySchema } from './discovery.validation.js';

export function createDiscoveryRouter(controller: DiscoveryController) {
  const router = Router();
  router.get('/users', validateQuery(discoveryQuerySchema), controller.list);
  return router;
}

