export interface ICell {
  readonly row: number;
  readonly col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

export class Cell implements ICell {
  constructor(
    public readonly row: number,
    public readonly col: number,
    public isMine: boolean = false,
    public isRevealed: boolean = false,
    public isFlagged: boolean = false,
    public neighborMines: number = 0
  ) {}

  flag(): void {
    if (!this.isRevealed) {
      this.isFlagged = !this.isFlagged;
    }
  }

  reveal(): void {
    if (!this.isFlagged) {
      this.isRevealed = true;
    }
  }
}

export enum GameState {
  IDLE = 'idle',
  PLAYING = 'playing',
  WON = 'won',
  LOST = 'lost'
}

export enum Difficulty {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  EXPERT = 'expert'
}

export interface IDifficultyConfig {
  readonly rows: number;
  readonly cols: number;
  readonly mines: number;
  readonly name: string;
}

export const DIFFICULTY_CONFIGS: Record<Difficulty, IDifficultyConfig> = {
  [Difficulty.BEGINNER]: {
    rows: 9,
    cols: 9,
    mines: 10,
    name: 'Beginner'
  },
  [Difficulty.INTERMEDIATE]: {
    rows: 16,
    cols: 16,
    mines: 40,
    name: 'Intermediate'
  },
  [Difficulty.EXPERT]: {
    rows: 16,
    cols: 30,
    mines: 99,
    name: 'Expert'
  }
};

export interface IGameStats {
  readonly minesLeft: number;
  readonly timeElapsed: number;
  readonly gameState: GameState;
  readonly difficulty: Difficulty;
}