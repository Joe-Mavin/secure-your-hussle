import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { InitiateMpesaPaymentInput, PaymentStatus } from '../types';

export class PaymentsApi {
  constructor(private readonly httpClient: HttpClient) {}

  initiateMpesa(input: InitiateMpesaPaymentInput): Promise<ApiResponse<PaymentStatus>> {
    return this.httpClient.post<PaymentStatus, InitiateMpesaPaymentInput>('/payments/mpesa/stk', input);
  }

  status(paymentId: string): Promise<ApiResponse<PaymentStatus>> {
    return this.httpClient.get<PaymentStatus>(`/payments/${paymentId}`);
  }
}
