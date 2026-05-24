import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { NavigationService } from './navigation.service.js';
import type { CreateRouteInput } from './navigation.types.js';

export class NavigationController {
  constructor(private readonly navigationService: NavigationService) {}

  createRoute: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    const body = req.body as Omit<CreateRouteInput, 'ownerId'>;
    sendSuccess(
      res,
      await this.navigationService.createRouteToken({
        ...body,
        ownerId: req.auth.userId,
      }),
      201,
    );
  });
}

