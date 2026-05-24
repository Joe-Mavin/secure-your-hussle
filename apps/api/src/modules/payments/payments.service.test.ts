import type { FieldEncryptionService } from '../../core/security/encryptionService.js';
import type { AuditLogger } from '../../core/security/securityAuditLogger.js';
import type { MpesaGateway, MpesaStkInput } from './mpesa/mpesaClient.js';
import type { PaymentsRepository } from './payments.repository.js';
import { PaymentsService } from './payments.service.js';
import type { MpesaCallbackBody, PaymentIntent, PaymentStatus } from './payments.types.js';

class FakePaymentsRepository implements PaymentsRepository {
  payment: PaymentIntent = {
    paymentId: 'payment-1',
    checkoutRequestId: 'checkout-1',
    status: 'pending',
  };

  async createPending(): Promise<PaymentIntent> {
    return { paymentId: 'payment-1', status: 'pending' };
  }

  async attachCheckout(): Promise<PaymentIntent> {
    return this.payment;
  }

  async findById(): Promise<PaymentIntent | null> {
    return this.payment;
  }

  async findByCheckoutRequestId(): Promise<PaymentIntent | null> {
    return this.payment;
  }

  async updateFromCallback(_checkoutRequestId: string, status: PaymentStatus): Promise<PaymentIntent> {
    this.payment = { ...this.payment, status };
    return this.payment;
  }
}

class FakeMpesaGateway implements MpesaGateway {
  input?: MpesaStkInput;

  async initiateStkPush(input: MpesaStkInput) {
    this.input = input;
    return {
      ResponseCode: '0',
      MerchantRequestID: 'merchant-1',
      CheckoutRequestID: 'checkout-1',
    };
  }
}

class FakeEncryptionService implements FieldEncryptionService {
  encryptJson(value: Record<string, unknown>): Buffer {
    return Buffer.from(JSON.stringify(value), 'utf8');
  }

  decryptJson<T extends Record<string, unknown>>(ciphertext: Buffer): T {
    return JSON.parse(ciphertext.toString('utf8')) as T;
  }
}

class FakeAuditLogger implements AuditLogger {
  async record(): Promise<void> {
    return undefined;
  }
}

describe('PaymentsService', () => {
  it('initiates STK push through the backend gateway', async () => {
    const gateway = new FakeMpesaGateway();
    const service = new PaymentsService(
      new FakePaymentsRepository(),
      gateway,
      new FakeEncryptionService(),
      new FakeAuditLogger(),
    );

    const payment = await service.initiateMpesa({
      userId: 'user-1',
      amountCents: 50000,
      phoneNumber: '+254700000000',
      purpose: 'premium_live_session',
    });

    expect(payment.checkoutRequestId).toBe('checkout-1');
    expect(gateway.input?.accountReference).toBe('payment-1');
  });

  it('marks callback result code zero as paid', async () => {
    const repository = new FakePaymentsRepository();
    const service = new PaymentsService(repository, new FakeMpesaGateway(), new FakeEncryptionService(), new FakeAuditLogger());
    const callback: MpesaCallbackBody = {
      Body: {
        stkCallback: {
          CheckoutRequestID: 'checkout-1',
          ResultCode: 0,
        },
      },
    };

    await service.handleMpesaCallback(callback);

    expect(repository.payment.status).toBe('paid');
  });
});

