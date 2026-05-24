import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { CreateRouteInput, StoredRouteToken } from './navigation.types.js';

export interface NavigationRepository {
  createRoute(input: CreateRouteInput, encryptedRoute: Buffer, expiresAt: Date): Promise<string>;
  createToken(routeId: string, tokenHash: string, expiresAt: Date): Promise<StoredRouteToken>;
}

export class PostgresNavigationRepository implements NavigationRepository {
  constructor(private readonly database: DatabaseClient) {}

  async createRoute(input: CreateRouteInput, encryptedRoute: Buffer, expiresAt: Date): Promise<string> {
    const result = await this.database.query<{ id: string }>(
      `INSERT INTO location_routes (owner_id, route_ciphertext, precision_meters, expires_at)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [input.ownerId, encryptedRoute, input.precisionMeters, expiresAt],
    );
    return result.rows[0].id;
  }

  async createToken(routeId: string, tokenHash: string, expiresAt: Date): Promise<StoredRouteToken> {
    await this.database.query(
      `INSERT INTO location_tokens (route_id, token_hash, expires_at)
       VALUES ($1, $2, $3)`,
      [routeId, tokenHash, expiresAt],
    );
    return { routeId, tokenHash, expiresAt };
  }
}

