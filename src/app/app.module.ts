import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { RouterModule, Routes } from '@angular/router';
import { MovieComponent } from './components';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  declarations: [ AppComponent, MovieComponent ],
  bootstrap: [ AppComponent ],
})
export class AppModule { }
