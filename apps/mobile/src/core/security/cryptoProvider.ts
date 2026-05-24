import nacl from 'tweetnacl';
import { decodeBase64, decodeUTF8, encodeBase64, encodeUTF8 } from 'tweetnacl-util';

export interface KeyPair {
  publicKey: string;
  secretKey: string;
}

export interface EncryptedPayload {
  ciphertext: string;
  nonce: string;
}

export interface CryptoProvider {
  createKeyPair(): KeyPair;
  encryptForRecipient(message: string, recipientPublicKey: string, senderSecretKey: string): EncryptedPayload;
  decryptFromSender(payload: EncryptedPayload, senderPublicKey: string, recipientSecretKey: string): string;
  randomToken(byteLength?: number): string;
}

export class TweetNaclCryptoProvider implements CryptoProvider {
  createKeyPair(): KeyPair {
    const keyPair = nacl.box.keyPair();
    return {
      publicKey: encodeBase64(keyPair.publicKey),
      secretKey: encodeBase64(keyPair.secretKey),
    };
  }

  encryptForRecipient(
    message: string,
    recipientPublicKey: string,
    senderSecretKey: string,
  ): EncryptedPayload {
    const nonce = nacl.randomBytes(nacl.box.nonceLength);
    const ciphertext = nacl.box(
      decodeUTF8(message),
      nonce,
      decodeBase64(recipientPublicKey),
      decodeBase64(senderSecretKey),
    );

    return {
      ciphertext: encodeBase64(ciphertext),
      nonce: encodeBase64(nonce),
    };
  }

  decryptFromSender(
    payload: EncryptedPayload,
    senderPublicKey: string,
    recipientSecretKey: string,
  ): string {
    const opened = nacl.box.open(
      decodeBase64(payload.ciphertext),
      decodeBase64(payload.nonce),
      decodeBase64(senderPublicKey),
      decodeBase64(recipientSecretKey),
    );

    if (!opened) {
      throw new Error('Unable to decrypt payload');
    }

    return encodeUTF8(opened);
  }

  randomToken(byteLength = 32): string {
    return encodeBase64(nacl.randomBytes(byteLength));
  }
}

