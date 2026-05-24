import type { ApiResponse } from '@safe-accross/shared';

import { env } from '../config/env';
import { STORAGE_KEYS } from '../constants/storageKeys';
import type { SecureStorage } from '../storage/secureStorage';

export interface HttpClient {
  get<T>(path: string): Promise<ApiResponse<T>>;
  post<TResponse, TBody extends object>(path: string, body: TBody): Promise<ApiResponse<TResponse>>;
  put<TResponse, TBody extends object>(path: string, body: TBody): Promise<ApiResponse<TResponse>>;
  delete<T>(path: string): Promise<ApiResponse<T>>;
}

export class FetchHttpClient implements HttpClient {
  constructor(private readonly secureStorage: SecureStorage) {}

  async get<T>(path: string): Promise<ApiResponse<T>> {
    return this.request<T>(path, { method: 'GET' });
  }

  async post<TResponse, TBody extends object>(
    path: string,
    body: TBody,
  ): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>(path, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async put<TResponse, TBody extends object>(
    path: string,
    body: TBody,
  ): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>(path, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  async delete<T>(path: string): Promise<ApiResponse<T>> {
    return this.request<T>(path, { method: 'DELETE' });
  }

  private async request<T>(path: string, init: RequestInit): Promise<ApiResponse<T>> {
    const accessToken = await this.secureStorage.getItem(STORAGE_KEYS.accessToken);
    const response = await fetch(`${env.apiBaseUrl}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(init.headers ?? {}),
      },
    });

    const body = (await response.json()) as ApiResponse<T>;
    return body;
  }
}
