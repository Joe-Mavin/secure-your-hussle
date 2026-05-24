import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { MessagingService } from './messaging.service.js';
import type { CreateMessageInput } from './messaging.types.js';

export class MessagingController {
  constructor(private readonly messagingService: MessagingService) {}

  rooms: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    sendSuccess(res, await this.messagingService.rooms(req.auth.userId));
  });

  messages: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    sendSuccess(res, await this.messagingService.messages(String(req.params.roomId)));
  });

  createMessage: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    const input = {
      ...(req.body as Omit<CreateMessageInput, 'roomId' | 'senderId' | 'senderAlias'>),
      roomId: String(req.params.roomId),
      senderId: req.auth.userId,
      senderAlias: req.auth.alias,
    };
    sendSuccess(res, await this.messagingService.createMessage(input), 201);
  });
}
