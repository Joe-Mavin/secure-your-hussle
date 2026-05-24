import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { AuthApi } from '../api/authApi';
import { toAuthSession } from '../models/authModels';
import type { AuthSession, LoginInput, RegisterInput } from '../types';

export interface AuthRepository {
  register(input: RegisterInput): Promise<AuthSession>;
  login(input: LoginInput): Promise<AuthSession>;
  session(): Promise<AuthSession>;
  logout(): Promise<void>;
}

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly api: AuthApi) {}

  async register(input: RegisterInput): Promise<AuthSession> {
    return toAuthSession(unwrapApiResponse(await this.api.register(input)));
  }

  async login(input: LoginInput): Promise<AuthSession> {
    return toAuthSession(unwrapApiResponse(await this.api.login(input)));
  }

  async session(): Promise<AuthSession> {
    return toAuthSession(unwrapApiResponse(await this.api.session()));
  }

  async logout(): Promise<void> {
    unwrapApiResponse(await this.api.logout());
  }
}

