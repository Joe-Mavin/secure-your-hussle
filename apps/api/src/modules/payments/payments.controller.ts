import type { Request, RequestHandler, Response } from 'express';

import { ApiError } from '../../core/errors/apiError.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { PaymentsService } from './payments.service.js';
import type { InitiateMpesaPaymentInput, MpesaCallbackBody } from './payments.types.js';

export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  initiateMpesa: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    if (!req.auth) {
      throw new ApiError(401, 'AUTH_INVALID', 'Missing session');
    }
    const body = req.body as Omit<InitiateMpesaPaymentInput, 'userId'>;
    sendSuccess(res, await this.paymentsService.initiateMpesa({ ...body, userId: req.auth.userId }), 201);
  });

  status: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    sendSuccess(res, await this.paymentsService.getStatus(String(req.params.paymentId)));
  });

  callback: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    sendSuccess(res, await this.paymentsService.handleMpesaCallback(req.body as MpesaCallbackBody));
  });
}
