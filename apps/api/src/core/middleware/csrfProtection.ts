import type { NextFunction, Request, Response } from 'express';

import { ApiError } from '../errors/apiError.js';

export function rejectCookieAuthWithoutCsrf(req: Request, _res: Response, next: NextFunction): void {
  const hasCookieAuth = Boolean(req.headers.cookie);
  const unsafeMethod = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);

  if (hasCookieAuth && unsafeMethod && !req.header('x-csrf-token')) {
    next(new ApiError(403, 'FORBIDDEN', 'Missing CSRF token'));
    return;
  }

  next();
}
