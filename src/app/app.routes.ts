import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Calendar } from './features/calendar/calendar';
import { Budget } from './features/budget/budget';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'calendar', component: Calendar },
  { path: 'budget', component: Budget }
];
