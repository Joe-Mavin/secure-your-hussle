import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { SafetyService } from './safety.service.js';
import type { TriggerSosInput } from './safety.types.js';

export class SafetyController {
  constructor(private readonly safetyService: SafetyService) {}

  triggerSos: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    const body = req.body as Omit<TriggerSosInput, 'userId'>;
    sendSuccess(res, await this.safetyService.triggerSos({ ...body, userId: req.auth.userId }), 201);
  });

  contacts: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    sendSuccess(res, await this.safetyService.trustedContacts(req.auth.userId));
  });
}

