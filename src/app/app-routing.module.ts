import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { availableRoutes } from './core/constants/routes';
import { SignInComponent } from './modules/auth/components/sign-in/sign-in.component';

const routes: Routes = [
  { path: '', redirectTo: availableRoutes.layout, pathMatch: 'full' },
  {
    path: availableRoutes.layout,
    loadChildren: () =>
      import('./modules/layout/layout.module').then((e) => e.LayoutModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
