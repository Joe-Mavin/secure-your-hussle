import { ApiError } from '../../core/errors/apiError.js';
import type { FieldEncryptionService } from '../../core/security/encryptionService.js';
import { sha256 } from '../../core/security/hash.js';
import type { AuditLogger } from '../../core/security/securityAuditLogger.js';
import type { MpesaGateway } from './mpesa/mpesaClient.js';
import type { PaymentsRepository } from './payments.repository.js';
import type { InitiateMpesaPaymentInput, MpesaCallbackBody, PaymentIntent } from './payments.types.js';

export class PaymentsService {
  constructor(
    private readonly repository: PaymentsRepository,
    private readonly mpesa: MpesaGateway,
    private readonly encryption: FieldEncryptionService,
    private readonly auditLogger: AuditLogger,
  ) {}

  async initiateMpesa(input: InitiateMpesaPaymentInput): Promise<PaymentIntent> {
    const pending = await this.repository.createPending(
      input.userId,
      input.amountCents,
      sha256(input.phoneNumber),
      new Date(Date.now() + 15 * 60_000),
    );

    const response = await this.mpesa.initiateStkPush({
      amountCents: input.amountCents,
      phoneNumber: input.phoneNumber,
      accountReference: pending.paymentId,
      description: input.purpose,
    });

    if (response.ResponseCode && response.ResponseCode !== '0') {
      throw new ApiError(502, 'PAYMENT_FAILED', response.ResponseDescription ?? 'Unable to process request');
    }

    await this.auditLogger.record({
      actorId: input.userId,
      eventType: 'payment.mpesa_stk_initiated',
      metadata: { paymentId: pending.paymentId },
    });

    return this.repository.attachCheckout(pending.paymentId, response.MerchantRequestID, response.CheckoutRequestID);
  }

  async getStatus(paymentId: string): Promise<PaymentIntent> {
    const payment = await this.repository.findById(paymentId);
    if (!payment) {
      throw new ApiError(404, 'NOT_FOUND', 'Payment not found');
    }
    return payment;
  }

  async handleMpesaCallback(body: MpesaCallbackBody): Promise<{ accepted: boolean }> {
    const callback = body.Body?.stkCallback;
    if (!callback?.CheckoutRequestID) {
      throw new ApiError(400, 'VALIDATION_FAILED', 'Invalid M-Pesa callback');
    }

    const pending = await this.repository.findByCheckoutRequestId(callback.CheckoutRequestID);
    if (!pending) {
      throw new ApiError(404, 'NOT_FOUND', 'Unknown checkout request');
    }

    const status = callback.ResultCode === 0 ? 'paid' : 'failed';
    await this.repository.updateFromCallback(
      callback.CheckoutRequestID,
      status,
      this.encryption.encryptJson(body as Record<string, unknown>),
    );
    await this.auditLogger.record({
      eventType: 'payment.mpesa_callback',
      metadata: { checkoutRequestId: callback.CheckoutRequestID, status },
    });

    return { accepted: true };
  }
}

