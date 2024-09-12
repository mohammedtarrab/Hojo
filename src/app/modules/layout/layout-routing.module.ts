import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SignInComponent } from '../auth/components/sign-in/sign-in.component';
// layout/
const routes: Routes = [
  { path: '', redirectTo: availableRoutes.auth, pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () => import('../auth/auth.module').then((e) => e.AuthModule),
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayoutRoutingModule {}
