import { z } from 'zod';

export const initiateMpesaPaymentSchema = z.object({
  amountCents: z.number().int().min(100).max(20000000),
  phoneNumber: z.string().regex(/^\+?2547\d{8}$/, 'Use a Kenyan Safaricom number'),
  purpose: z.enum(['premium_live_session', 'safety_subscription']),
});

