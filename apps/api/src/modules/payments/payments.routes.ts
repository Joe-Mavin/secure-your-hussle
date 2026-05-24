import { Router } from 'express';

import { authenticate } from '../../core/middleware/authenticate.js';
import { validateBody } from '../../core/middleware/validateRequest.js';
import type { TokenService } from '../../core/security/tokenService.js';
import type { PaymentsController } from './payments.controller.js';
import { initiateMpesaPaymentSchema, mpesaCallbackSchema } from './payments.validation.js';

export function createPaymentsRouter(controller: PaymentsController, tokenService: TokenService) {
  const router = Router();
  router.post('/mpesa/stk', authenticate(tokenService), validateBody(initiateMpesaPaymentSchema), controller.initiateMpesa);
  router.post('/mpesa/callback', validateBody(mpesaCallbackSchema), controller.callback);
  router.get('/:paymentId', authenticate(tokenService), controller.status);
  return router;
}

