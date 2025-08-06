import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameState, Difficulty, IGameStats, DIFFICULTY_CONFIGS } from '../../../../core/models/game.models';

@Component({
  selector: 'app-game-controls',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './game-controls.component.html',
  styleUrls: ['./game-controls.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameControlsComponent {
  @Input() gameStats: IGameStats | null = null;
  @Output() newGame = new EventEmitter<Difficulty>();
  @Output() difficultyChange = new EventEmitter<Difficulty>();

  readonly GameState = GameState;
  readonly Difficulty = Difficulty;
  readonly difficultyConfigs = DIFFICULTY_CONFIGS;

  get selectedDifficulty(): Difficulty {
    return this.gameStats?.difficulty || Difficulty.BEGINNER;
  }

  get minesLeft(): number {
    return this.gameStats?.minesLeft || 0;
  }

  get timeElapsed(): number {
    return this.gameStats?.timeElapsed || 0;
  }

  get gameState(): GameState {
    return this.gameStats?.gameState || GameState.IDLE;
  }

  get faceEmoji(): string {
    switch (this.gameState) {
      case GameState.WON:
        return '😎';
      case GameState.LOST:
        return '😵';
      case GameState.PLAYING:
        return '🙂';
      default:
        return '🙂';
    }
  }

  get gameStatusText(): string {
    switch (this.gameState) {
      case GameState.WON:
        return 'You Won! 🎉';
      case GameState.LOST:
        return 'Game Over 💥';
      case GameState.PLAYING:
        return 'Playing...';
      default:
        return 'Click to start';
    }
  }

  onNewGame(): void {
    this.newGame.emit(this.selectedDifficulty);
  }

  onDifficultyChange(difficulty: Difficulty): void {
    this.difficultyChange.emit(difficulty);
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  formatMinesLeft(count: number): string {
    return count.toString().padStart(3, '0');
  }

  getDifficultyOptions(): Array<{ value: Difficulty; label: string }> {
    return Object.entries(this.difficultyConfigs).map(([key, config]) => ({
      value: key as Difficulty,
      label: config.name
    }));
  }
}