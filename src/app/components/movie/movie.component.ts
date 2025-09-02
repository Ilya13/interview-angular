import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import {Movie} from '../../models/movie.model'

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieComponent {
  @Input() movie!: Movie;
  @Output() toggleStatus = new EventEmitter<Movie>();
  @Output() delete = new EventEmitter<number>();

  onToggleStatus() {
    this.toggleStatus.emit({ ...this.movie, isOnline: !this.movie.isOnline });
  }

  onDelete() {
    this.delete.emit(this.movie.id);
  }
}
