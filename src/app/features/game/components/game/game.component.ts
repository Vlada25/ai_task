import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { GameService } from '../../../../core/services/game.service';
import { GameBoardComponent } from '../game-board/game-board.component';
import { GameControlsComponent } from '../game-controls/game-controls.component';
import { Cell, Difficulty, IGameStats } from '../../../../core/models/game.models';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, GameBoardComponent, GameControlsComponent],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameComponent implements OnInit, OnDestroy {
  board: Cell[][] = [];
  gameStats: IGameStats | null = null;

  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly gameService: GameService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.gameService.board$
      .pipe(takeUntil(this.destroy$))
      .subscribe(board => {
        this.board = board;
        this.cdr.markForCheck();
      });

    this.gameService.gameStats$
      .pipe(takeUntil(this.destroy$))
      .subscribe(stats => {
        this.gameStats = stats;
        this.cdr.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onCellClick(event: { row: number; col: number }): void {
    this.gameService.revealCell(event.row, event.col);
  }

  onCellRightClick(event: { row: number; col: number }): void {
    this.gameService.flagCell(event.row, event.col);
  }

  onNewGame(difficulty: Difficulty): void {
    this.gameService.initializeGame(difficulty);
  }

  onDifficultyChange(difficulty: Difficulty): void {
    this.gameService.initializeGame(difficulty);
  }
}