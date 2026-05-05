export type Cell = '' | 'X' | 'O';
export type Board = [Cell[], Cell[], Cell[]];
export type GameStatus = 'waiting' | 'ongoing' | 'win: X' | 'win: O' | 'draw';

export interface Player {
  id: string;
  name: string;
  symbol: 'X' | 'O';
}

export interface Game {
  id: string;
  board: Board;
  players: Player[];
  currentPlayerId: string;
  status: GameStatus;
  creator: string;
  winnerId: string | null;
}
