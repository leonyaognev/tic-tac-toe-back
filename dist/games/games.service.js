"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GamesService = void 0;
const common_1 = require("@nestjs/common");
let GamesService = class GamesService {
    constructor() {
        this.games = new Map();
    }
    createGame(userId, userName, vsAI) {
        const id = crypto.randomUUID();
        const players = [
            { id: userId, name: userName, symbol: 'X' },
        ];
        if (vsAI) {
            players.push({ id: 'ai', name: 'HAL 9000', symbol: 'O' });
        }
        const game = {
            id,
            board: [['', '', ''], ['', '', ''], ['', '', '']],
            players,
            currentPlayerId: userId,
            status: players.length === 2 ? 'ongoing' : 'waiting',
            winnerId: null,
        };
        this.games.set(id, game);
        return game;
    }
    findAll() {
        return Array.from(this.games.values());
    }
    findOne(id) {
        return this.games.get(id);
    }
    joinGame(id, userId, userName) {
        const game = this.games.get(id);
        if (!game)
            return null;
        if (game.players.length >= 2) {
            throw new Error('Game is full');
        }
        if (!game.players.find(p => p.id === userId)) {
            game.players.push({ id: userId, name: userName, symbol: 'O' });
        }
        game.status = 'ongoing';
        return game;
    }
    makeMove(id, userId, i, j) {
        const game = this.games.get(id);
        if (!game)
            return null;
        if (game.status !== 'ongoing') {
            throw new Error('Game is not active');
        }
        if (game.currentPlayerId !== userId) {
            throw new Error('Not your turn');
        }
        if (game.board[i][j] !== '') {
            throw new Error('Cell already occupied');
        }
        const player = game.players.find(p => p.id === userId);
        if (!player)
            return null;
        game.board[i][j] = player.symbol;
        let result = this.checkWinner(game.board);
        if (!result) {
            const nextPlayer = game.players.find(p => p.id !== userId);
            if (nextPlayer) {
                if (nextPlayer.id === 'ai') {
                    this.makeAIMove(game.board);
                    result = this.checkWinner(game.board);
                    game.currentPlayerId = userId;
                }
                else {
                    game.currentPlayerId = nextPlayer.id;
                }
            }
        }
        if (result === 'draw') {
            game.status = 'draw';
        }
        else if (result === 'O' || result === 'X') {
            game.status = `win: ${result}`;
            const winner = game.players.find(p => p.symbol === result);
            game.winnerId = winner?.id ?? null;
        }
        return game;
    }
    checkWinner(board) {
        const lines = [
            [board[0][0], board[0][1], board[0][2]],
            [board[1][0], board[1][1], board[1][2]],
            [board[2][0], board[2][1], board[2][2]],
            [board[0][0], board[1][0], board[2][0]],
            [board[0][1], board[1][1], board[2][1]],
            [board[0][2], board[1][2], board[2][2]],
            [board[0][0], board[1][1], board[2][2]],
            [board[0][2], board[1][1], board[2][0]],
        ];
        for (const line of lines) {
            if (line[0] && line.every(c => c === line[0])) {
                return line[0];
            }
        }
        if (board.flat().every(c => c !== ''))
            return 'draw';
        return null;
    }
    makeAIMove(board) {
        const move = this.minimax(board, true, 0);
        if (move.i !== -1) {
            board[move.i][move.j] = 'O';
        }
    }
    minimax(board, isMaximizing, depth) {
        const winner = this.checkWinner(board);
        if (winner === 'O')
            return { score: 10 - depth, i: -1, j: -1 };
        if (winner === 'X')
            return { score: depth - 10, i: -1, j: -1 };
        if (winner === 'draw')
            return { score: 0, i: -1, j: -1 };
        let best = {
            score: isMaximizing ? -Infinity : Infinity,
            i: -1,
            j: -1,
        };
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i][j] === '') {
                    board[i][j] = isMaximizing ? 'O' : 'X';
                    const result = this.minimax(board, !isMaximizing, depth + 1);
                    board[i][j] = '';
                    if (isMaximizing && result.score > best.score) {
                        best = { score: result.score, i, j };
                    }
                    if (!isMaximizing && result.score < best.score) {
                        best = { score: result.score, i, j };
                    }
                }
            }
        }
        return best;
    }
};
exports.GamesService = GamesService;
exports.GamesService = GamesService = __decorate([
    (0, common_1.Injectable)()
], GamesService);
//# sourceMappingURL=games.service.js.map