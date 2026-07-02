import { Routes } from '@angular/router';
import { InlineComponent } from './inline';

export const routes: Routes = [
  { path: '', redirectTo: '/open-graph', pathMatch: 'full' },
  { path: 'open-graph', component: InlineComponent }
];