"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GamesController = void 0;
const common_1 = require("@nestjs/common");
const games_service_1 = require("./games.service");
const auth_service_1 = require("../auth/auth.service");
const game_dto_1 = require("./dto/game.dto");
let GamesController = class GamesController {
    constructor(gamesService, authService) {
        this.gamesService = gamesService;
        this.authService = authService;
    }
    findAll(req, res) {
        const user = this.getAuthUser(req);
        if (!user) {
            return res.status(401).json({ message: 'token not valid' });
        }
        const games = this.gamesService.findAll();
        return res.json(games);
    }
    findOne(id, req, res) {
        const user = this.getAuthUser(req);
        if (!user) {
            return res.status(401).json({ message: 'token not valid' });
        }
        const game = this.gamesService.findOne(id);
        if (!game) {
            return res.status(404).json({ message: 'Game not found' });
        }
        return res.json(game);
    }
    create(body, req, res) {
        const user = this.getAuthUser(req);
        if (!user) {
            return res.status(401).json({ message: 'token not valid' });
        }
        const game = this.gamesService.createGame(user.id, user.name, body.vsAI);
        return res.json(game);
    }
    join(id, req, res) {
        const user = this.getAuthUser(req);
        if (!user) {
            return res.status(401).json({ message: 'token not valid' });
        }
        try {
            const game = this.gamesService.joinGame(id, user.id, user.name);
            if (!game) {
                return res.status(404).json({ message: 'Game not found' });
            }
            return res.json(game);
        }
        catch (error) {
            return res.status(400).json({ message: error.message });
        }
    }
    move(id, body, req, res) {
        const user = this.getAuthUser(req);
        if (!user) {
            return res.status(401).json({ message: 'token not valid' });
        }
        try {
            const game = this.gamesService.makeMove(id, user.id, body.i, body.j);
            if (!game) {
                return res.status(404).json({ message: 'Game not found' });
            }
            return res.status(200).json({ status: 'success' });
        }
        catch (error) {
            return res.status(400).json({ message: error.message });
        }
    }
    getAuthUser(req) {
        const authHeader = req.headers.authorization;
        if (!authHeader)
            return null;
        const token = authHeader.replace('Bearer ', '');
        return this.authService.validateToken(token);
    }
};
exports.GamesController = GamesController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], GamesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], GamesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [game_dto_1.CreateGameDto, Object, Object]),
    __metadata("design:returntype", void 0)
], GamesController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/join'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], GamesController.prototype, "join", null);
__decorate([
    (0, common_1.Post)(':id/move'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, game_dto_1.MakeMoveDto, Object, Object]),
    __metadata("design:returntype", void 0)
], GamesController.prototype, "move", null);
exports.GamesController = GamesController = __decorate([
    (0, common_1.Controller)('api/games'),
    __metadata("design:paramtypes", [games_service_1.GamesService,
        auth_service_1.AuthService])
], GamesController);
//# sourceMappingURL=games.controller.js.map