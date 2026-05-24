import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { AuthSession, LoginInput, RegisterInput } from '../types';

export class AuthApi {
  constructor(private readonly httpClient: HttpClient) {}

  register(input: RegisterInput): Promise<ApiResponse<AuthSession>> {
    return this.httpClient.post<AuthSession, RegisterInput>('/auth/register', input);
  }

  login(input: LoginInput): Promise<ApiResponse<AuthSession>> {
    return this.httpClient.post<AuthSession, LoginInput>('/auth/login', input);
  }

  session(): Promise<ApiResponse<AuthSession>> {
    return this.httpClient.get<AuthSession>('/auth/session');
  }

  logout(): Promise<ApiResponse<{ revoked: boolean }>> {
    return this.httpClient.post<{ revoked: boolean }, Record<string, unknown>>('/auth/logout', {});
  }
}
