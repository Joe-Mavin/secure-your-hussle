import jwt from 'jsonwebtoken';

export interface AuthTokenPayload {
  userId: string;
  alias: string;
}

export interface IssuedTokens {
  accessToken: string;
  refreshToken: string;
  expiresInSeconds: number;
}

export interface JwtConfig {
  accessSecret: string;
  refreshSecret: string;
  accessTtlSeconds: number;
  refreshTtlSeconds: number;
}

export interface TokenService {
  issueTokens(payload: AuthTokenPayload): IssuedTokens;
  verifyAccessToken(token: string): AuthTokenPayload;
}

export class JwtTokenService implements TokenService {
  constructor(private readonly config: JwtConfig) {}

  issueTokens(payload: AuthTokenPayload): IssuedTokens {
    return {
      accessToken: jwt.sign(payload, this.config.accessSecret, {
        expiresIn: this.config.accessTtlSeconds,
        subject: payload.userId,
      }),
      refreshToken: jwt.sign(payload, this.config.refreshSecret, {
        expiresIn: this.config.refreshTtlSeconds,
        subject: payload.userId,
      }),
      expiresInSeconds: this.config.accessTtlSeconds,
    };
  }

  verifyAccessToken(token: string): AuthTokenPayload {
    const payload = jwt.verify(token, this.config.accessSecret) as jwt.JwtPayload;
    return {
      userId: String(payload.userId),
      alias: String(payload.alias),
    };
  }
}

