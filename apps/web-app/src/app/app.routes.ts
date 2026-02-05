import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent
      ),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('@org/features/dashboard/feature').then((m) => m.dashboardRoutes),
      },
      {
        path: 'users',
        loadChildren: () =>
          import('@org/features/users/feature').then((m) => m.usersRoutes),
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('@org/features/settings/feature').then((m) => m.settingsRoutes),
      },
    ],
  },
  {
    path: 'auth',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component').then(
        (m) => m.AuthLayoutComponent
      ),
    children: [
      {
        path: '',
        loadChildren: () =>
          import('@org/features/auth/feature').then((m) => m.authRoutes),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
