import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { ForgetPasswordComponent } from './components/forget-password/forget-password.component';
import { AuthGuard } from 'src/app/core/guards/authentication.guard';
// layout/signIn
const routes: Routes = [
  {
    path: '',
    redirectTo: availableRoutes.signIn,
    pathMatch: 'full',
  },
  {
    path: availableRoutes.signIn,
    component: SignInComponent,
  },
  {
    path: availableRoutes.forget_password,
    component: ForgetPasswordComponent,
  },
  { path: '**', redirectTo: availableRoutes.signIn }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
