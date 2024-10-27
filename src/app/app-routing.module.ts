import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/authentication.guard';
import { availableRoutes } from './core/constants/routes';
import { CanDeactivateGuard } from './core/guards/CanDeactivate.guard';
import { RoleGuard } from './core/guards/role-guard.guard';
import { EditProfileComponent } from './shared/components/edit-profile/edit-profile.component';
import { GuestGuard } from './core/guards/guest-guard.guard';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./modules/auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'guest',
    canActivate: [GuestGuard],
    loadChildren: () =>
      import('./modules/guest/guest.module').then((m) => m.GuestModule),
  },
  {
    path: 'specialist',
    canActivate: [GuestGuard],

    loadChildren: () =>
      import('./modules/Specialist/specialist-layout.module').then(
        (m) => m.SpecialistLayoutModule
      ),
  },
  {
    path: 'company',
    canActivate: [GuestGuard], 

    loadChildren: () =>
      import('./modules/Company/company-module.module').then(
        (m) => m.CompanyModule
      ),
  },
  {
    path: 'admin',
    // canActivate: [GuestGuard], 

    loadChildren: () =>
      import('./modules/System-Admin/admin-layoute.module').then(
        (m) => m.AdminLayouteModule
      ),
  },
  {
    path: ':user_type/edit-profile/:id',
    component: EditProfileComponent,
  },
  { path: '', redirectTo: 'guest/home', pathMatch: 'full' }, // Redirect to guest home
  { path: '**', redirectTo: 'guest/home', pathMatch: 'full' }, // Catch-all for unknown routes
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
