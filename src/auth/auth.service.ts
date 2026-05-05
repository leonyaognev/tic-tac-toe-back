import { Injectable } from '@nestjs/common';
import { User } from './interfaces/user.interface';
import * as jwt from 'jsonwebtoken';

const ACCESS_SECRET = 'access_super_secret';
const REFRESH_SECRET = 'refresh_super_secret';

const REFRESH_TOKEN_TTL = '7d';
const ACCESS_TOKEN_TTL = '15m';

@Injectable()
export class AuthService {
  private users = new Map<string, User>();
  private refreshTokens = new Map<string, string>(); // token -> user

  register(name: string, password: string): { status: string; id: string } {
    for (const user of this.users.values()) {
      if (user.name === name) {
        throw new Error('username already exists');
      }
    }

    const id = this.generateId();
    this.users.set(id, { id, name, password });

    return { status: 'success', id };
  }

  login(name: string, password: string): { accessToken: string; user: { id: string; name: string } } | null {
    const user = Array.from(this.users.values()).find(u => u.name === name);

    if (!user || user.password !== password) {
      return null;
    }

    const accessToken = this.generateToken(user, ACCESS_TOKEN_TTL, ACCESS_SECRET);
    const refreshToken = this.generateToken(user, REFRESH_TOKEN_TTL, REFRESH_SECRET);

    this.refreshTokens.set(refreshToken, user.id);

    return {
      accessToken,
      user: { id: user.id, name: user.name },
    };
  }

  validateAccessToken(token: string): User | null {
    try {
      const payload = jwt.verify(token, ACCESS_SECRET) as any;
      return this.users.get(payload.sub) ?? null;
    } catch {
      return null;
    }
  }

  validateRefreshToken(refreshToken: string): { accessToken: string; refreshToken: string; } | null {
    let user: User;

    try {
      const payload = jwt.verify(refreshToken, REFRESH_SECRET) as any;
      user = this.users.get(payload.sub);
      if (!user) return null;
      console.log("user not found in database");
    } catch {
      console.log("token not valid");
      return null
    }

    if (!this.refreshTokens.has(refreshToken)) { return null }
    this.refreshTokens.delete(refreshToken);


    const newAccessToken = this.generateToken(user, ACCESS_TOKEN_TTL, ACCESS_SECRET);
    const newRefreshToken = this.generateToken(user, REFRESH_TOKEN_TTL, REFRESH_SECRET);

    this.refreshTokens.set(newRefreshToken, user.id);


    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  getRefreshToken(user: { id: string, name: string }): string {
    return this.generateToken(user, REFRESH_TOKEN_TTL, REFRESH_SECRET);
  }

  logout(refreshToken: string): void {
    this.refreshTokens.delete(refreshToken);
  }

  private generateId(): string {
    return crypto.randomUUID();
  }

  private generateToken(user: { id: string, name: string }, ttl: string, secret: string): string {
    const accessToken = jwt.sign(
      { sub: user.id, name: user.name },
      secret,
      { expiresIn: ttl }
    );

    return accessToken;
  }
}
