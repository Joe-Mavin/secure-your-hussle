import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { ChatMessage, ChatRoom, CreateMessageInput } from './messaging.types.js';

interface MessageRow {
  id: string;
  room_id: string;
  alias: string;
  ciphertext: string;
  nonce: string;
  key_version: number;
  expires_at: Date;
  created_at: Date;
}

export interface MessagingRepository {
  rooms(userId: string): Promise<ChatRoom[]>;
  messages(roomId: string): Promise<ChatMessage[]>;
  createMessage(input: CreateMessageInput): Promise<ChatMessage>;
}

export class PostgresMessagingRepository implements MessagingRepository {
  constructor(private readonly database: DatabaseClient) {}

  async rooms(userId: string): Promise<ChatRoom[]> {
    const result = await this.database.query<{ id: string; alias: string; public_key: string }>(
      `SELECT chat_rooms.id, users.alias, chat_participants.public_key
       FROM chat_participants
       JOIN chat_rooms ON chat_rooms.id = chat_participants.room_id
       JOIN users ON users.id = chat_participants.user_id
       WHERE chat_participants.room_id IN (
         SELECT room_id FROM chat_participants WHERE user_id = $1
       )
       AND chat_participants.user_id <> $1
       LIMIT 50`,
      [userId],
    );

    return result.rows.map((row) => ({
      id: row.id,
      alias: row.alias,
      recipientPublicKey: row.public_key,
    }));
  }

  async messages(roomId: string): Promise<ChatMessage[]> {
    const result = await this.database.query<MessageRow>(
      `SELECT messages.id, messages.room_id, users.alias, messages.ciphertext, messages.nonce,
              messages.key_version, messages.expires_at, messages.created_at
       FROM messages
       JOIN users ON users.id = messages.sender_id
       WHERE messages.room_id = $1
       AND messages.expires_at > now()
       AND messages.deleted_at IS NULL
       ORDER BY messages.created_at DESC
       LIMIT 100`,
      [roomId],
    );
    return result.rows.map(mapMessage);
  }

  async createMessage(input: CreateMessageInput): Promise<ChatMessage> {
    const result = await this.database.query<MessageRow>(
      `INSERT INTO messages (room_id, sender_id, ciphertext, nonce, key_version, expires_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, room_id, $7::text AS alias, ciphertext, nonce, key_version, expires_at, created_at`,
      [
        input.roomId,
        input.senderId,
        input.ciphertext,
        input.nonce,
        input.keyVersion,
        input.expiresAt,
        input.senderAlias,
      ],
    );
    return mapMessage(result.rows[0]);
  }
}

function mapMessage(row: MessageRow): ChatMessage {
  return {
    id: row.id,
    roomId: row.room_id,
    senderAlias: row.alias,
    ciphertext: row.ciphertext,
    nonce: row.nonce,
    keyVersion: row.key_version,
    expiresAt: row.expires_at.toISOString(),
    createdAt: row.created_at.toISOString(),
  };
}

