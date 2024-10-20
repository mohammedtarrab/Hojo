import { NgModule } from '@angular/core';
import { ActivatedRoute, RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { ForgetPasswordComponent } from './components/forget-password/forget-password.component';
import { AuthGuard } from 'src/app/core/guards/authentication.guard';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { VerificationCodeComponent } from './components/verification-code/verification-code.component';
import { NewPasswordComponent } from './components/new-password/new-password.component';
import { ProfileComponent } from './components/profile/profile.component';
import { RoleGuard } from 'src/app/core/guards/role-guard.guard';
import { ChangePasswordComponent } from 'src/app/shared/components/change-password/change-password.component';
// layout/signIn
const routes: Routes = [
  { path: '', redirectTo: availableRoutes.home, pathMatch: 'full' },
  {
    path: availableRoutes.signUP,
    component: SignUpComponent,
  },
  {
    path: 'sign-in',
    component: SignInComponent,
  },
  {
    path: 'verification-code',
    component: VerificationCodeComponent,
  },
  {
    path: 'new-password',
    component: NewPasswordComponent,
  },
  {
    path: 'change-password',
    component:ChangePasswordComponent ,
  },
  {
    path: availableRoutes.forget_password,
    component: ForgetPasswordComponent,
  },
  {
    path: 'profile/:id',
    component: ProfileComponent,
    // canActivate: [AuthGuard],
  },
  // { path: '**', redirectTo: availableRoutes.home, pathMatch: 'full' },
  // { path: '', redirectTo: availableRoutes.home, pathMatch: 'full' },
  // {
  //   path: 'auth',
  //   children: [
  //     { path: 'sign-up', component: SignUpComponent },
  //     { path: 'sign-in', component: SignInComponent },
  //     { path: 'forget-password', component: ForgetPasswordComponent },
  //     { path: 'home', component: HomeComponent },
  //     { path: '', redirectTo: 'home', pathMatch: 'full' },
  //     { path: '**', redirectTo: 'home', pathMatch: 'full' }
  //   ]
  // }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
