import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { SettingsService } from './settings.service.js';
import type { PrivacySettings } from './settings.types.js';

export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  privacy: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    sendSuccess(res, await this.settingsService.getPrivacy(req.auth.userId));
  });

  updatePrivacy: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    sendSuccess(res, await this.settingsService.updatePrivacy(req.auth.userId, req.body as PrivacySettings));
  });
}

