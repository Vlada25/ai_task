import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval, Subject } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
import { 
  Cell, 
  GameState, 
  Difficulty, 
  DIFFICULTY_CONFIGS, 
  IGameStats,
  IDifficultyConfig 
} from '../models/game.models';

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly _board$ = new BehaviorSubject<Cell[][]>([]);
  private readonly _gameStats$ = new BehaviorSubject<IGameStats>({
    minesLeft: 0,
    timeElapsed: 0,
    gameState: GameState.IDLE,
    difficulty: Difficulty.BEGINNER
  });

  private readonly _destroy$ = new Subject<void>();
  private _currentConfig: IDifficultyConfig = DIFFICULTY_CONFIGS[Difficulty.BEGINNER];
  private _startTime: number = 0;
  private _timerSubscription?: any;

  readonly board$: Observable<Cell[][]> = this._board$.asObservable();
  readonly gameStats$: Observable<IGameStats> = this._gameStats$.asObservable();

  constructor() {
    this.initializeGame(Difficulty.BEGINNER);
  }

  initializeGame(difficulty: Difficulty): void {
    this.stopTimer();
    this._currentConfig = DIFFICULTY_CONFIGS[difficulty];
    
    const board = this.createEmptyBoard();
    this._board$.next(board);
    
    this.updateGameStats({
      minesLeft: this._currentConfig.mines,
      timeElapsed: 0,
      gameState: GameState.IDLE,
      difficulty
    });
  }

  startGame(firstClickRow: number, firstClickCol: number): void {
    if (this._gameStats$.value.gameState !== GameState.IDLE) {
      return;
    }

    const board = this.placeMines(firstClickRow, firstClickCol);
    this.calculateNeighborMines(board);
    this._board$.next(board);
    
    this.updateGameStats({
      ...this._gameStats$.value,
      gameState: GameState.PLAYING
    });

    this.startTimer();
  }

  revealCell(row: number, col: number): void {
    const currentStats = this._gameStats$.value;
    if (currentStats.gameState !== GameState.PLAYING && currentStats.gameState !== GameState.IDLE) {
      return;
    }

    const board = this._board$.value;
    const cell = board[row][col];

    if (cell.isRevealed || cell.isFlagged) {
      return;
    }

    // Start game on first click
    if (currentStats.gameState === GameState.IDLE) {
      this.startGame(row, col);
      // Get updated board after mine placement and reveal the clicked cell
      const updatedBoard = this._board$.value;
      const updatedCell = updatedBoard[row][col];
      this.revealCellRecursive(updatedBoard, updatedCell);
      this._board$.next([...updatedBoard]);
    } else {
      this.revealCellRecursive(board, cell);
      this._board$.next([...board]);
    }

    this.checkGameState();
  }

  flagCell(row: number, col: number): void {
    const currentStats = this._gameStats$.value;
    if (currentStats.gameState !== GameState.PLAYING) {
      return;
    }

    const board = this._board$.value;
    const cell = board[row][col];

    if (cell.isRevealed) {
      return;
    }

    cell.flag();
    
    const minesLeft = currentStats.minesLeft + (cell.isFlagged ? -1 : 1);
    this.updateGameStats({
      ...currentStats,
      minesLeft
    });

    this._board$.next([...board]);
  }

  private createEmptyBoard(): Cell[][] {
    const board: Cell[][] = [];
    
    for (let row = 0; row < this._currentConfig.rows; row++) {
      board[row] = [];
      for (let col = 0; col < this._currentConfig.cols; col++) {
        board[row][col] = new Cell(row, col);
      }
    }
    
    return board;
  }

  private placeMines(excludeRow: number, excludeCol: number): Cell[][] {
    const board = this._board$.value.map(row => 
      row.map(cell => new Cell(cell.row, cell.col, cell.isMine, cell.isRevealed, cell.isFlagged, cell.neighborMines))
    );
    const totalCells = this._currentConfig.rows * this._currentConfig.cols;
    let minesPlaced = 0;

    while (minesPlaced < this._currentConfig.mines) {
      const randomIndex = Math.floor(Math.random() * totalCells);
      const row = Math.floor(randomIndex / this._currentConfig.cols);
      const col = randomIndex % this._currentConfig.cols;

      // Don't place mine on first click or if already has mine
      if ((row === excludeRow && col === excludeCol) || board[row][col].isMine) {
        continue;
      }

      board[row][col].isMine = true;
      minesPlaced++;
    }

    return board;
  }

  private calculateNeighborMines(board: Cell[][]): void {
    for (let row = 0; row < this._currentConfig.rows; row++) {
      for (let col = 0; col < this._currentConfig.cols; col++) {
        if (!board[row][col].isMine) {
          board[row][col].neighborMines = this.countNeighborMines(board, row, col);
        }
      }
    }
  }

  private countNeighborMines(board: Cell[][], row: number, col: number): number {
    let count = 0;
    
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const newRow = row + i;
        const newCol = col + j;
        
        if (this.isValidCell(newRow, newCol) && board[newRow][newCol].isMine) {
          count++;
        }
      }
    }
    
    return count;
  }

  private revealCellRecursive(board: Cell[][], cell: Cell): void {
    if (cell.isRevealed || cell.isFlagged) {
      return;
    }

    cell.reveal();

    // If cell has no neighboring mines, reveal all neighbors
    if (!cell.isMine && cell.neighborMines === 0) {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const newRow = cell.row + i;
          const newCol = cell.col + j;
          
          if (this.isValidCell(newRow, newCol)) {
            this.revealCellRecursive(board, board[newRow][newCol]);
          }
        }
      }
    }
  }

  private isValidCell(row: number, col: number): boolean {
    return row >= 0 && row < this._currentConfig.rows && 
           col >= 0 && col < this._currentConfig.cols;
  }

  private checkGameState(): void {
    const board = this._board$.value;
    const currentStats = this._gameStats$.value;

    // Don't check game state if game hasn't started yet
    if (currentStats.gameState === GameState.IDLE) {
      return;
    }

    // Check if player hit a mine
    const hitMine = board.some(row => 
      row.some(cell => cell.isMine && cell.isRevealed)
    );

    if (hitMine) {
      this.stopTimer();
      // Reveal all mines
      board.forEach(row => {
        row.forEach(cell => {
          if (cell.isMine) {
            cell.isRevealed = true;
          }
        });
      });
      
      this.updateGameStats({
        ...currentStats,
        gameState: GameState.LOST
      });
      return;
    }

    // Check if player won (all non-mine cells revealed)
    // Only check if there are actually mines on the board
    const totalMines = board.flat().filter(cell => cell.isMine).length;
    if (totalMines > 0) {
      const allNonMinesRevealed = board.every(row => 
        row.every(cell => cell.isMine || cell.isRevealed)
      );

      if (allNonMinesRevealed) {
        this.stopTimer();
        this.updateGameStats({
          ...currentStats,
          gameState: GameState.WON,
          minesLeft: 0
        });
      }
    }
  }

  private startTimer(): void {
    this._startTime = Date.now();
    this._timerSubscription = interval(1000)
      .pipe(takeUntil(this._destroy$))
      .subscribe(() => {
        const timeElapsed = Math.floor((Date.now() - this._startTime) / 1000);
        this.updateGameStats({
          ...this._gameStats$.value,
          timeElapsed
        });
      });
  }

  private stopTimer(): void {
    if (this._timerSubscription) {
      this._timerSubscription.unsubscribe();
      this._timerSubscription = undefined;
    }
  }

  private updateGameStats(stats: IGameStats): void {
    this._gameStats$.next(stats);
  }

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
    this.stopTimer();
  }
}