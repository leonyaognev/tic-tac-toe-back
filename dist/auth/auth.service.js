"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
let AuthService = class AuthService {
    constructor() {
        this.users = new Map();
        this.accessTokens = new Map();
        this.refreshTokens = new Map();
    }
    register(name, password) {
        for (const user of this.users.values()) {
            if (user.name === name) {
                throw new Error('username already exists');
            }
        }
        const id = this.generateId();
        this.users.set(id, { id, name, password });
        return { status: 'success', id };
    }
    login(name, password) {
        const user = Array.from(this.users.values()).find(u => u.name === name);
        if (!user || user.password !== password) {
            return null;
        }
        const accessToken = this.generateToken();
        const refreshToken = this.generateToken();
        this.accessTokens.set(accessToken, user.id);
        this.refreshTokens.set(refreshToken, user.id);
        return {
            accessToken,
            user: { id: user.id, name: user.name },
        };
    }
    validateToken(token) {
        const userId = this.accessTokens.get(token);
        if (!userId)
            return null;
        return this.users.get(userId) ?? null;
    }
    getRefreshToken() {
        return this.generateToken();
    }
    generateId() {
        return crypto.randomUUID();
    }
    generateToken() {
        return crypto.randomUUID();
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)()
], AuthService);
//# sourceMappingURL=auth.service.js.map