import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { RouterModule, Routes } from '@angular/router';
import { MovieCardComponent, MovieComponent, MoviesListComponent } from './components';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: MoviesListComponent },
];

@NgModule({
  imports: [BrowserModule, RouterModule.forRoot(routes), FormsModule, ReactiveFormsModule],
  declarations: [ AppComponent, MovieComponent, MoviesListComponent, MovieCardComponent ],
  bootstrap: [ AppComponent ],
})
export class AppModule { }
