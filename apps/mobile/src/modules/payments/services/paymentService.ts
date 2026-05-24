import type { PaymentsRepository } from '../repository/paymentsRepository';
import type { InitiateMpesaPaymentInput, PaymentStatus } from '../types';

export interface PaymentService {
  initiatePayment(input: InitiateMpesaPaymentInput): Promise<PaymentStatus>;
  getStatus(paymentId: string): Promise<PaymentStatus>;
}

export class MpesaPaymentService implements PaymentService {
  constructor(private readonly repository: PaymentsRepository) {}

  initiatePayment(input: InitiateMpesaPaymentInput): Promise<PaymentStatus> {
    return this.repository.initiateMpesa(input);
  }

  getStatus(paymentId: string): Promise<PaymentStatus> {
    return this.repository.status(paymentId);
  }
}

