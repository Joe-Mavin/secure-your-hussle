import { z } from 'zod';

export const initiateMpesaPaymentSchema = z.object({
  amountCents: z.number().int().min(100).max(20_000_000),
  phoneNumber: z.string().regex(/^\+?2547\d{8}$/),
  purpose: z.enum(['premium_live_session', 'safety_subscription']),
});

export const mpesaCallbackSchema = z.object({
  Body: z
    .object({
      stkCallback: z
        .object({
          MerchantRequestID: z.string().optional(),
          CheckoutRequestID: z.string().optional(),
          ResultCode: z.number(),
          ResultDesc: z.string().optional(),
          CallbackMetadata: z.record(z.unknown()).optional(),
        })
        .optional(),
    })
    .optional(),
});

