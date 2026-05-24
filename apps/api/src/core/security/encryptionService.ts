import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';

export interface FieldEncryptionService {
  encryptJson(value: Record<string, unknown>): Buffer;
  decryptJson<T extends Record<string, unknown>>(ciphertext: Buffer): T;
}

export class EncryptionService implements FieldEncryptionService {
  private readonly key: Buffer;

  constructor(secret: string) {
    this.key = createHash('sha256').update(secret).digest();
  }

  encryptJson(value: Record<string, unknown>): Buffer {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.key, iv);
    const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([iv, tag, encrypted]);
  }

  decryptJson<T extends Record<string, unknown>>(ciphertext: Buffer): T {
    const iv = ciphertext.subarray(0, 12);
    const tag = ciphertext.subarray(12, 28);
    const encrypted = ciphertext.subarray(28);
    const decipher = createDecipheriv('aes-256-gcm', this.key, iv);
    decipher.setAuthTag(tag);
    const plaintext = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
    return JSON.parse(plaintext) as T;
  }
}

