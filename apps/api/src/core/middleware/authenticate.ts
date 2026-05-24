import type { NextFunction, Request, Response } from 'express';

import { ApiError } from '../errors/apiError.js';
import type { TokenService } from '../security/tokenService.js';

export function authenticate(tokenService: TokenService) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const header = req.header('authorization');
    const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined;
    if (!token) {
      return next(new ApiError(401, 'AUTH_INVALID', 'Missing access token'));
    }

    try {
      req.auth = tokenService.verifyAccessToken(token);
      return next();
    } catch {
      return next(new ApiError(401, 'AUTH_INVALID', 'Invalid access token'));
    }
  };
}

