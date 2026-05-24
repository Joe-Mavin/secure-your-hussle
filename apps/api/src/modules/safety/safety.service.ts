import type { FieldEncryptionService } from '../../core/security/encryptionService.js';
import type { AuditLogger } from '../../core/security/securityAuditLogger.js';
import type { SafetyRepository } from './safety.repository.js';
import type { SosEvent, TriggerSosInput, TrustedContact } from './safety.types.js';

export class SafetyService {
  constructor(
    private readonly repository: SafetyRepository,
    private readonly encryption: FieldEncryptionService,
    private readonly auditLogger: AuditLogger,
  ) {}

  async triggerSos(input: TriggerSosInput): Promise<SosEvent> {
    const encryptedMessage = input.message ? this.encryption.encryptJson({ message: input.message }) : null;
    const sos = await this.repository.triggerSos(input, encryptedMessage);
    await this.auditLogger.record({
      actorId: input.userId,
      eventType: 'safety.sos_triggered',
      severity: 'critical',
      metadata: { sosId: sos.id, includeLocation: input.includeLocation },
    });
    return sos;
  }

  trustedContacts(userId: string): Promise<TrustedContact[]> {
    return this.repository.trustedContacts(userId);
  }
}

