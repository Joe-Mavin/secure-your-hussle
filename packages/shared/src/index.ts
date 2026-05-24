export type ApiErrorCode =
  | 'AUTH_INVALID'
  | 'VALIDATION_FAILED'
  | 'PAYMENT_FAILED'
  | 'PAYMENT_PENDING'
  | 'TOKEN_EXPIRED'
  | 'NOT_FOUND'
  | 'RATE_LIMITED'
  | 'FORBIDDEN'
  | 'INTERNAL_ERROR';

export interface ApiErrorBody {
  code: ApiErrorCode;
  message: string;
  details?: Record<string, unknown>;
}

export type ApiResponse<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: ApiErrorBody;
    };

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresInSeconds: number;
}

export interface PublicProfile {
  id: string;
  alias: string;
  avatarUrl?: string;
  reputationScore: number;
  verificationLevel: 'unverified' | 'community' | 'document' | 'trusted';
}

export interface EncryptedEnvelope {
  ciphertext: string;
  nonce: string;
  keyVersion: number;
  expiresAt: string;
}

export interface RouteToken {
  routeId: string;
  token: string;
  expiresAt: string;
}

export interface PaymentIntent {
  paymentId: string;
  checkoutRequestId?: string;
  status: 'pending' | 'paid' | 'failed' | 'expired';
}

