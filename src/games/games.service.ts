import { Injectable } from '@nestjs/common';
import { Game, Board, Cell, Player } from './interfaces/game.interface';

@Injectable()
export class GamesService {
  private games = new Map<string, Game>();

  createGame(userId: string, userName: string, vsAI?: boolean): Game {
    const id = crypto.randomUUID();

    const players: Player[] = [
      { id: userId, name: userName, symbol: 'X' },
    ];

    if (vsAI) {
      players.push({ id: 'ai', name: 'HAL 9000', symbol: 'O' });
    }

    const game: Game = {
      id,
      board: [['', '', ''], ['', '', ''], ['', '', '']] as Board,
      players,
      currentPlayerId: userId,
      status: players.length === 2 ? 'ongoing' : 'waiting',
      creator: userName,
      winnerId: null,
    };

    this.games.set(id, game);
    return game;
  }

  findAll(): Game[] {
    return Array.from(this.games.values());
  }

  findOne(id: string): Game | undefined {
    return this.games.get(id);
  }

  joinGame(id: string, userId: string, userName: string): Game | null {
    const game = this.games.get(id);
    if (!game) return null;

    if (game.players.length >= 2) {
      throw new Error('Game is full');
    }

    if (!game.players.find(p => p.id === userId)) {
      game.players.push({ id: userId, name: userName, symbol: 'O' });
    }

    game.status = 'ongoing';
    return game;
  }

  makeMove(id: string, userId: string, i: number, j: number): Game | null {
    const game = this.games.get(id);
    if (!game) return null;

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
    if (!player) return null;

    game.board[i][j] = player.symbol;

    let result = this.checkWinner(game.board);

    if (!result) {
      const nextPlayer = game.players.find(p => p.id !== userId);

      if (nextPlayer) {
        if (nextPlayer.id === 'ai') {
          this.makeAIMove(game.board);
          result = this.checkWinner(game.board);
          game.currentPlayerId = userId;
        } else {
          game.currentPlayerId = nextPlayer.id;
        }
      }
    }

    if (result === 'draw') {
      game.status = 'draw';
    } else if (result === 'O' || result === 'X') {
      game.status = `win: ${result}`;
      const winner = game.players.find(p => p.symbol === result);
      game.winnerId = winner?.id ?? null;
    }

    return game;
  }

  checkWinner(board: Board): Cell | 'draw' | null {
    const lines: Cell[][] = [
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

    if (board.flat().every(c => c !== '')) return 'draw';

    return null;
  }

  makeAIMove(board: Board): void {
    const move = this.minimax(board, true, 0);

    if (move.i !== -1) {
      board[move.i][move.j] = 'O';
    }
  }

  minimax(board: Board, isMaximizing: boolean, depth: number): { score: number; i: number; j: number } {
    const winner = this.checkWinner(board);

    if (winner === 'O') return { score: 10 - depth, i: -1, j: -1 };
    if (winner === 'X') return { score: depth - 10, i: -1, j: -1 };
    if (winner === 'draw') return { score: 0, i: -1, j: -1 };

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
}
