import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/authentication.guard';
import { availableRoutes } from './core/constants/routes';
import { CanDeactivateGuard } from './core/guards/CanDeactivate.guard';
import { RoleGuard } from './core/guards/role-guard.guard';

const routes: Routes = [
  {
    path: 'auth', // Lazy load AuthModule
    loadChildren: () =>
      import('./modules/auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'guest', // Lazy load AuthModule
    loadChildren: () =>
      import('./modules/guest/guest.module').then((m) => m.GuestModule),
  },
  {
    path: 'specialist', // Lazy load AuthModule
    loadChildren: () =>
      import('./modules/Specialist/specialist-layout.module').then(
        (m) => m.SpecialistLayoutModule
      ),
    canActivate: [RoleGuard],
  },
  {
    path: 'company', // Lazy load AuthModule
    loadChildren: () =>
      import('./modules/Company/company-module.module').then(
        (m) => m.CompanyModule
      ),
    // canActivate: [RoleGuard],
  },
  { path: '', redirectTo: availableRoutes.guest, pathMatch: 'full' },
  // {
  //   path: availableRoutes.layout, // Lazy load LayoutModule
  //   loadChildren: () =>
  //     import('./modules/layout/layout.module').then((m) => m.LayoutModule),
  // },
  { path: '**', redirectTo: 'guest', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
