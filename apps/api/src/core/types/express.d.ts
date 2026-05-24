import type { AuthTokenPayload } from '../security/tokenService.js';

declare global {
  namespace Express {
    interface Request {
      auth?: AuthTokenPayload;
    }
  }
}

export {};

