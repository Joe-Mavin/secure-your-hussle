import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { CreateLiveSessionInput, LiveSession } from '../types';

export class StreamingApi {
  constructor(private readonly httpClient: HttpClient) {}

  list(): Promise<ApiResponse<LiveSession[]>> {
    return this.httpClient.get<LiveSession[]>('/streaming/sessions');
  }

  create(input: CreateLiveSessionInput): Promise<ApiResponse<LiveSession>> {
    return this.httpClient.post<LiveSession, CreateLiveSessionInput>('/streaming/sessions', input);
  }
}
