import type { PaymentIntent } from '@safe-accross/shared';

export interface InitiateMpesaPaymentInput {
  amountCents: number;
  phoneNumber: string;
  purpose: 'premium_live_session' | 'safety_subscription';
}

export type PaymentStatus = PaymentIntent;
