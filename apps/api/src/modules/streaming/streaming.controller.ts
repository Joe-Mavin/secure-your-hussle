import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { StreamingService } from './streaming.service.js';
import type { CreateLiveSessionInput } from './streaming.types.js';

export class StreamingController {
  constructor(private readonly streamingService: StreamingService) {}

  list: RequestHandler = asyncHandler(async (_req: Request, res: Response) => {
    sendSuccess(res, await this.streamingService.list());
  });

  create: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    const body = req.body as Omit<CreateLiveSessionInput, 'hostId'>;
    sendSuccess(res, await this.streamingService.create({ ...body, hostId: req.auth.userId }), 201);
  });
}

