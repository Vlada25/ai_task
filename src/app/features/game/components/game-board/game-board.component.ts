import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cell } from '../../../../core/models/game.models';

@Component({
  selector: 'app-game-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-board.component.html',
  styleUrls: ['./game-board.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameBoardComponent {
  @Input() board: Cell[][] = [];
  @Output() cellClick = new EventEmitter<{ row: number; col: number }>();
  @Output() cellRightClick = new EventEmitter<{ row: number; col: number }>();

  constructor(private readonly cdr: ChangeDetectorRef) {}

  onCellClick(row: number, col: number): void {
    this.cellClick.emit({ row, col });
  }

  onCellRightClick(event: MouseEvent, row: number, col: number): void {
    event.preventDefault();
    this.cellRightClick.emit({ row, col });
  }

  getCellClass(cell: Cell): string {
    const classes: string[] = ['cell'];
    
    if (cell.isRevealed) {
      classes.push('revealed');
      
      if (cell.isMine) {
        classes.push('mine');
      } else if (cell.neighborMines > 0) {
        classes.push(`number-${cell.neighborMines}`);
      }
    } else if (cell.isFlagged) {
      classes.push('flagged');
    } else {
      classes.push('hidden');
    }
    
    return classes.join(' ');
  }

  getCellContent(cell: Cell): string {
    if (!cell.isRevealed) {
      return cell.isFlagged ? '🚩' : '';
    }
    
    if (cell.isMine) {
      return '💣';
    }
    
    return cell.neighborMines > 0 ? cell.neighborMines.toString() : '';
  }

  trackByRowIndex(index: number): number {
    return index;
  }

  trackByCellIndex(index: number, cell: Cell): string {
    return `${cell.row}-${cell.col}`;
  }
}