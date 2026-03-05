import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'breakfast',
    loadComponent: () => import('./breakfast/breakfast.component').then((m) => m.BreakfastComponent),
  },
  {
    path: 'lunch',
    loadComponent: () => import('./lunch/lunch.component').then((m) => m.LunchComponent),
  },
  {
    path: 'dinner',
    loadComponent: () => import('./dinner/dinner.component').then((m) => m.DinnerComponent),
  },
  {
    path: 'snacks',
    loadComponent: () => import('./snacks/snacks.component').then((m) => m.SnacksComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
