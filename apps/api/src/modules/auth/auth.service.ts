import { ApiError } from '../../core/errors/apiError.js';
import type { AuditLogger } from '../../core/security/securityAuditLogger.js';
import type { PasswordHashService } from '../../core/security/passwordHasher.js';
import type { TokenService } from '../../core/security/tokenService.js';
import type { UserRepository } from './auth.repository.js';
import type { AuthSession, AuthUser, LoginInput, RegisterInput } from './auth.types.js';

export class AuthService {
  constructor(
    private readonly users: UserRepository,
    private readonly passwordHasher: PasswordHashService,
    private readonly tokenService: TokenService,
    private readonly auditLogger: AuditLogger,
  ) {}

  async register(input: RegisterInput): Promise<AuthSession> {
    const existing = await this.users.findByAlias(input.alias);
    if (existing) {
      throw new ApiError(409, 'VALIDATION_FAILED', 'Alias is already in use');
    }

    const passwordHash = await this.passwordHasher.hash(input.password);
    const user = await this.users.create(input.alias, passwordHash);
    await this.auditLogger.record({ actorId: user.id, eventType: 'auth.registered' });
    return this.createSession(user);
  }

  async login(input: LoginInput): Promise<AuthSession> {
    const user = await this.users.findByAlias(input.alias);
    if (!user) {
      throw new ApiError(401, 'AUTH_INVALID', 'Invalid alias or password');
    }

    const validPassword = await this.passwordHasher.verify(user.passwordHash, input.password);
    if (!validPassword) {
      await this.auditLogger.record({ actorId: user.id, eventType: 'auth.failed_login', severity: 'warning' });
      throw new ApiError(401, 'AUTH_INVALID', 'Invalid alias or password');
    }

    await this.auditLogger.record({ actorId: user.id, eventType: 'auth.login' });
    return this.createSession(user);
  }

  async getSession(userId: string): Promise<AuthUser> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new ApiError(404, 'NOT_FOUND', 'Session user not found');
    }
    return user;
  }

  async logout(userId: string): Promise<{ revoked: boolean }> {
    await this.auditLogger.record({ actorId: userId, eventType: 'auth.logout' });
    return { revoked: true };
  }

  private async createSession(user: AuthUser): Promise<AuthSession> {
    const tokens = this.tokenService.issueTokens({ userId: user.id, alias: user.alias });
    await this.users.createRefreshSession(
      user.id,
      tokens.refreshToken,
      new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    );
    return { user, tokens };
  }
}

