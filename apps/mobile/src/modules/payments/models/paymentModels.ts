import type { PaymentStatus } from '../types';

export type PaymentStatusDto = PaymentStatus;

export function toPaymentStatus(dto: PaymentStatusDto): PaymentStatus {
  return dto;
}
