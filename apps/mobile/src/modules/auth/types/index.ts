import type { AuthTokens } from '@safe-accross/shared';

export interface AuthUser {
  id: string;
  alias: string;
  reputationScore: number;
  verificationLevel: string;
}

export interface LoginInput {
  alias: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  acceptedPrivacyPolicy: boolean;
}

export interface AuthSession {
  user: AuthUser;
  tokens: AuthTokens;
}

