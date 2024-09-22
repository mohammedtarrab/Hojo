import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { ForgetPasswordComponent } from './components/forget-password/forget-password.component';
import { AuthGuard } from 'src/app/core/guards/authentication.guard';
import { HomeComponent } from './components/home/home.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { GrantsListComponent } from '../grants/grants-list/grants-list.component';
import { MyArticlesComponent } from '../articles/my-articles/my-articles.component';
import { VerificationCodeComponent } from './components/verification-code/verification-code.component';
import { NewPasswordComponent } from './components/new-password/new-password.component';
import { ProfileComponent } from './components/profile/profile.component';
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
    path: availableRoutes.home,
    component: HomeComponent,
  },
  {
    path: 'grants',
    component: GrantsListComponent,
  },
  {
    path: 'articles',
    component: MyArticlesComponent,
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
    path: availableRoutes.forget_password,
    component: ForgetPasswordComponent,
  },
  {
    path: 'profile',
    component: ProfileComponent,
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
