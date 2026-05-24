import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { AuthService } from './auth.service.js';
import type { LoginInput, RegisterInput } from './auth.types.js';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    const session = await this.authService.register(req.body as RegisterInput);
    sendSuccess(res, session, 201);
  });

  login: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    const session = await this.authService.login(req.body as LoginInput);
    sendSuccess(res, session);
  });

  session: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    const user = await this.authService.getSession(req.auth.userId);
    sendSuccess(res, {
      user,
      tokens: {
        accessToken: '',
        refreshToken: '',
        expiresInSeconds: 0,
      },
    });
  });

  logout: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    sendSuccess(res, await this.authService.logout(req.auth.userId));
  });
}

