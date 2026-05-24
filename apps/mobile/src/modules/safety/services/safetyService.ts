import type { SafetyRepository } from '../repository/safetyRepository';
import type { SosEvent, TriggerSosInput, TrustedContact } from '../types';

export interface SafetyService {
  triggerSos(input: TriggerSosInput): Promise<SosEvent>;
  trustedContacts(): Promise<TrustedContact[]>;
}

export class SafetyServiceImpl implements SafetyService {
  constructor(private readonly repository: SafetyRepository) {}

  triggerSos(input: TriggerSosInput): Promise<SosEvent> {
    return this.repository.triggerSos(input);
  }

  trustedContacts(): Promise<TrustedContact[]> {
    return this.repository.trustedContacts();
  }
}

