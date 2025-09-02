import { Component, inject, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter, map, startWith, switchMap } from 'rxjs/operators';
import { Movie } from '../../models/movie.model';
import { MoviesService } from 'src/app/services/movies-service.service';

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.scss'],
})
export class MoviesListComponent implements OnInit {
  private readonly _moviesService = inject(MoviesService);

  movies$!: Observable<Movie[]>;
  searchControl = new FormControl('');
  movieControl = new FormControl('');

  ngOnInit(): void {
    this.movies$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      map(value => value?.trim() || ''),
      debounceTime(500),
      distinctUntilChanged(),
      filter(value => value.length === 0 || value.length >= 3),
      switchMap(search => this._moviesService.getMovies(search))
    );
  }

  addMovie(): void {
    const name = this.movieControl.value?.trim();
    if (name) {
      this._moviesService.addMovie(name);
      this.movieControl.reset();
    }
  }

  updateMovie(movie: Movie): void {
    this._moviesService.updateMovie(movie);
  }

  deleteMovie(id: number): void {
    this._moviesService.deleteMovie(id);
  }

  setAllOnline(): void {
    this.movies$.subscribe(movies => {
      movies.forEach(m => {
        if (!m.isOnline) {
          this._moviesService.updateMovie({ ...m, isOnline: true });
        }
      });
    });
  }
}
