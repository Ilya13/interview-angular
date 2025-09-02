import { Injectable, OnInit } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Movie } from '../models';

@Injectable({
  providedIn: 'root',
})
export class MoviesService implements OnInit {
  private moviesSubject = new BehaviorSubject<Movie[]>([]);
  private movies$ = this.moviesSubject.asObservable();

  ngOnInit(): void {
    this.moviesSubject.next([
      { id: 1, name: 'Dune', isOnline: true },
      { id: 2, name: 'Blade Runner 2049', isOnline: false },
      { id: 3, name: 'Interstellar', isOnline: true },
    ]);
  }

  getMovies(searchName: string = ''): Observable<Movie[]> {
    return this.movies$.pipe(
      map((movies) =>
        movies.filter((m) =>
          m.name.toLowerCase().includes(searchName.toLowerCase())
        )
      )
    );
  }

  addMovie(name: string): void {
    const currentMovies = this.moviesSubject.value;
    const newMovie: Movie = {
      id: this.generateId(),
      name,
      isOnline: false,
    };
    this.moviesSubject.next([...currentMovies, newMovie]);
  }

  updateMovie(updated: Movie): void {
    const currentMovies = this.moviesSubject.value.map((m) =>
      m.id === updated.id ? updated : m
    );
    this.moviesSubject.next(currentMovies);
  }

  deleteMovie(id: number): void {
    const currentMovies = this.moviesSubject.value.filter((m) => m.id !== id);
    this.moviesSubject.next(currentMovies);
  }

  private generateId(): number {
    return (
      Math.max(0, ...this.moviesSubject.value.map((m) => m.id)) + 1
    );
  }
}
