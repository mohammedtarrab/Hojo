import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { RouterModule } from '@angular/router';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { ForgetPasswordComponent } from './components/forget-password/forget-password.component';
import { HomeComponent } from './components/home/home.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { NewPasswordComponent } from './components/new-password/new-password.component';
import { VerificationCodeComponent } from './components/verification-code/verification-code.component';
import { ProfileComponent } from './components/profile/profile.component';

import { CodeInputModule } from 'angular-code-input';
import { NgxOtpInputComponent } from 'ngx-otp-input';

@NgModule({
  declarations: [
    SignInComponent,
    SignUpComponent,
    ForgetPasswordComponent,
    HomeComponent,
    VerificationCodeComponent,
    NewPasswordComponent,
    ProfileComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    CodeInputModule,
    NgxOtpInputComponent,
    CodeInputModule.forRoot({
      codeLength: 6,
      isCharsCode: true,
      code: 'abcdef',
    }),
  ],
  exports: [AuthRoutingModule],
  providers: [],
})
export class AuthModule {}
