import type { AuthTokens } from '@safe-accross/shared';

export interface AuthUser {
  id: string;
  alias: string;
  reputationScore: number;
  verificationLevel: string;
}

export interface RegisterInput {
  alias: string;
  password: string;
  acceptedPrivacyPolicy: true;
}

export interface LoginInput {
  alias: string;
  password: string;
}

export interface AuthSession {
  user: AuthUser;
  tokens: AuthTokens;
}

export interface UserRecord extends AuthUser {
  passwordHash: string;
}

