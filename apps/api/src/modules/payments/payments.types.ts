export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'expired';

export interface InitiateMpesaPaymentInput {
  userId: string;
  amountCents: number;
  phoneNumber: string;
  purpose: 'premium_live_session' | 'safety_subscription';
}

export interface PaymentIntent {
  paymentId: string;
  checkoutRequestId?: string;
  status: PaymentStatus;
}

export interface MpesaStkResponse {
  MerchantRequestID?: string;
  CheckoutRequestID?: string;
  ResponseCode?: string;
  ResponseDescription?: string;
  CustomerMessage?: string;
}

export interface MpesaCallbackBody {
  Body?: {
    stkCallback?: {
      MerchantRequestID?: string;
      CheckoutRequestID?: string;
      ResultCode?: number;
      ResultDesc?: string;
      CallbackMetadata?: Record<string, unknown>;
    };
  };
}

