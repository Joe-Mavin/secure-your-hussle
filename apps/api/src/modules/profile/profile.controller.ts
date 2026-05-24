import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { ProfileService } from './profile.service.js';
import type { ProfileUpdateInput } from './profile.types.js';

export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  me: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    sendSuccess(res, await this.profileService.getProfile(req.auth.userId));
  });

  update: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    sendSuccess(res, await this.profileService.updateProfile(req.auth.userId, req.body as ProfileUpdateInput));
  });
}

