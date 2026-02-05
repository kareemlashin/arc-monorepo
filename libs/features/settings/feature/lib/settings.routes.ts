import { Routes } from '@angular/router';

export const settingsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./settings/settings.component').then((m) => m.SettingsComponent),
    children: [
      {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full',
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./profile-settings/profile-settings.component').then(
            (m) => m.ProfileSettingsComponent
          ),
      },
      {
        path: 'security',
        loadComponent: () =>
          import('./security-settings/security-settings.component').then(
            (m) => m.SecuritySettingsComponent
          ),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./notification-settings/notification-settings.component').then(
            (m) => m.NotificationSettingsComponent
          ),
      },
    ],
  },
];
