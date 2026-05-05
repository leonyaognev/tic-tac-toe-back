import { User } from './interfaces/user.interface';
export declare class AuthService {
    private users;
    private accessTokens;
    private refreshTokens;
    register(name: string, password: string): {
        status: string;
        id: string;
    };
    login(name: string, password: string): {
        accessToken: string;
        user: {
            id: string;
            name: string;
        };
    } | null;
    validateToken(token: string): User | null;
    getRefreshToken(): string;
    private generateId;
    private generateToken;
}
