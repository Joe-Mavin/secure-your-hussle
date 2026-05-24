import { Router } from 'express';

import { validateBody } from '../../core/middleware/validateRequest.js';
import { authenticate } from '../../core/middleware/authenticate.js';
import type { TokenService } from '../../core/security/tokenService.js';
import type { AuthController } from './auth.controller.js';
import { loginSchema, registerSchema } from './auth.validation.js';

export function createAuthRouter(controller: AuthController, tokenService: TokenService) {
  const router = Router();

  router.post('/register', validateBody(registerSchema), controller.register);
  router.post('/login', validateBody(loginSchema), controller.login);
  router.get('/session', authenticate(tokenService), controller.session);
  router.post('/logout', authenticate(tokenService), controller.logout);

  return router;
}
