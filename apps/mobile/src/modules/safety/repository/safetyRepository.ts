import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { SafetyApi } from '../api/safetyApi';
import { toSosEvent, toTrustedContact } from '../models/safetyModels';
import type { SosEvent, TriggerSosInput, TrustedContact } from '../types';

export interface SafetyRepository {
  triggerSos(input: TriggerSosInput): Promise<SosEvent>;
  trustedContacts(): Promise<TrustedContact[]>;
}

export class SafetyRepositoryImpl implements SafetyRepository {
  constructor(private readonly api: SafetyApi) {}

  async triggerSos(input: TriggerSosInput): Promise<SosEvent> {
    return toSosEvent(unwrapApiResponse(await this.api.triggerSos(input)));
  }

  async trustedContacts(): Promise<TrustedContact[]> {
    return unwrapApiResponse(await this.api.trustedContacts()).map(toTrustedContact);
  }
}

