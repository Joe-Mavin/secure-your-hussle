import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { PaymentsApi } from '../api/paymentsApi';
import { toPaymentStatus } from '../models/paymentModels';
import type { InitiateMpesaPaymentInput, PaymentStatus } from '../types';

export interface PaymentsRepository {
  initiateMpesa(input: InitiateMpesaPaymentInput): Promise<PaymentStatus>;
  status(paymentId: string): Promise<PaymentStatus>;
}

export class PaymentsRepositoryImpl implements PaymentsRepository {
  constructor(private readonly api: PaymentsApi) {}

  async initiateMpesa(input: InitiateMpesaPaymentInput): Promise<PaymentStatus> {
    return toPaymentStatus(unwrapApiResponse(await this.api.initiateMpesa(input)));
  }

  async status(paymentId: string): Promise<PaymentStatus> {
    return toPaymentStatus(unwrapApiResponse(await this.api.status(paymentId)));
  }
}

