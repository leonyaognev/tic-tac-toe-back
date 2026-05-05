import { Game, Board, Cell } from './interfaces/game.interface';
export declare class GamesService {
    private games;
    createGame(userId: string, userName: string, vsAI?: boolean): Game;
    findAll(): Game[];
    findOne(id: string): Game | undefined;
    joinGame(id: string, userId: string, userName: string): Game | null;
    makeMove(id: string, userId: string, i: number, j: number): Game | null;
    checkWinner(board: Board): Cell | 'draw' | null;
    makeAIMove(board: Board): void;
    minimax(board: Board, isMaximizing: boolean, depth: number): {
        score: number;
        i: number;
        j: number;
    };
}
