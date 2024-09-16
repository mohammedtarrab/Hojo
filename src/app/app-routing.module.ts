import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/authentication.guard';
import { availableRoutes } from './core/constants/routes';

const routes: Routes = [
  {
    path: 'auth', // Lazy load AuthModule
    loadChildren: () =>
      import('./modules/auth/auth.module').then((m) => m.AuthModule),
  },
  { path: '', redirectTo: availableRoutes.layout, pathMatch: 'full' },
  {
    path: availableRoutes.layout, // Lazy load LayoutModule
    loadChildren: () =>
      import('./modules/layout/layout.module').then((m) => m.LayoutModule),
    canActivate: [AuthGuard], // Apply the AuthGuard here
  },
  { path: '**', redirectTo: 'auth', pathMatch: 'full' }, // Wildcard route, can adjust as needed
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
