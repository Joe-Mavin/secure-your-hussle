import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { PaymentIntent, PaymentStatus } from './payments.types.js';

interface PaymentRow {
  id: string;
  checkout_request_id: string | null;
  status: PaymentStatus;
}

export interface PaymentsRepository {
  createPending(userId: string, amountCents: number, msisdnHash: string, expiresAt: Date): Promise<PaymentIntent>;
  attachCheckout(paymentId: string, merchantRequestId?: string, checkoutRequestId?: string): Promise<PaymentIntent>;
  findById(paymentId: string): Promise<PaymentIntent | null>;
  findByCheckoutRequestId(checkoutRequestId: string): Promise<PaymentIntent | null>;
  updateFromCallback(checkoutRequestId: string, status: PaymentStatus, encryptedPayload: Buffer): Promise<PaymentIntent>;
}

export class PostgresPaymentsRepository implements PaymentsRepository {
  constructor(private readonly database: DatabaseClient) {}

  async createPending(userId: string, amountCents: number, msisdnHash: string, expiresAt: Date): Promise<PaymentIntent> {
    const result = await this.database.query<PaymentRow>(
      `INSERT INTO payments (user_id, amount_cents, msisdn_hash, expires_at)
       VALUES ($1, $2, $3, $4)
       RETURNING id, checkout_request_id, status`,
      [userId, amountCents, msisdnHash, expiresAt],
    );
    return mapPayment(result.rows[0]);
  }

  async attachCheckout(paymentId: string, merchantRequestId?: string, checkoutRequestId?: string): Promise<PaymentIntent> {
    const result = await this.database.query<PaymentRow>(
      `UPDATE payments
       SET merchant_request_id = $2, checkout_request_id = $3, updated_at = now()
       WHERE id = $1
       RETURNING id, checkout_request_id, status`,
      [paymentId, merchantRequestId ?? null, checkoutRequestId ?? null],
    );
    return mapPayment(result.rows[0]);
  }

  async findById(paymentId: string): Promise<PaymentIntent | null> {
    const result = await this.database.query<PaymentRow>(
      `SELECT id, checkout_request_id, status FROM payments WHERE id = $1`,
      [paymentId],
    );
    return result.rows[0] ? mapPayment(result.rows[0]) : null;
  }

  async findByCheckoutRequestId(checkoutRequestId: string): Promise<PaymentIntent | null> {
    const result = await this.database.query<PaymentRow>(
      `SELECT id, checkout_request_id, status FROM payments WHERE checkout_request_id = $1`,
      [checkoutRequestId],
    );
    return result.rows[0] ? mapPayment(result.rows[0]) : null;
  }

  async updateFromCallback(checkoutRequestId: string, status: PaymentStatus, encryptedPayload: Buffer): Promise<PaymentIntent> {
    const result = await this.database.query<PaymentRow>(
      `UPDATE payments
       SET status = $2, provider_payload_ciphertext = $3, updated_at = now()
       WHERE checkout_request_id = $1
       RETURNING id, checkout_request_id, status`,
      [checkoutRequestId, status, encryptedPayload],
    );
    return mapPayment(result.rows[0]);
  }
}

function mapPayment(row: PaymentRow): PaymentIntent {
  return {
    paymentId: row.id,
    checkoutRequestId: row.checkout_request_id ?? undefined,
    status: row.status,
  };
}

