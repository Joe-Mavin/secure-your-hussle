import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { SosEvent, TriggerSosInput, TrustedContact } from '../types';

export class SafetyApi {
  constructor(private readonly httpClient: HttpClient) {}

  triggerSos(input: TriggerSosInput): Promise<ApiResponse<SosEvent>> {
    return this.httpClient.post<SosEvent, TriggerSosInput>('/safety/sos', input);
  }

  trustedContacts(): Promise<ApiResponse<TrustedContact[]>> {
    return this.httpClient.get<TrustedContact[]>('/safety/trusted-contacts');
  }
}
