import { Component, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-verification-code',
  templateUrl: './verification-code.component.html',
  styleUrls: ['./verification-code.component.scss'],
})
export class VerificationCodeComponent implements OnInit {
  // otpOptions = { otpLength: 4, autoFocus: true };
  accessTranslation = availableRoutes.auth;
  verificationForm: UntypedFormGroup;
  code = '';
  email: string;
  userData: any;
  verifyData: { email: any; code: any };
  constructor(
    private fb: FormBuilder,
    public auth: AuthService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.email = this.auth.email;
    const userObject = localStorage.getItem('user');
    this.userData = userObject ? JSON.parse(userObject) : null;
  }
  onCodeChanged(code: any) {
    this.code = code;
  }
  validateInput(event: KeyboardEvent): void {
    const invalidChars = ['e', 'E', '+', '-', '='];
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
    }
  }
  onKeydown(event: KeyboardEvent) {
    this.validateInput(event);
  }
  resendCode() {
    this.auth.resendCode().subscribe((res) => {
      console.log(res);
    });
  }
  verifyCode() {
    if (this.code.toString().length === 4) {
      this.verifyData = { email: this.auth.email, code: this.code };
      this.auth.vertifyCode(this.verifyData).subscribe((res) => {
        const userId = res.data.id;
        this.auth.user.next(res.data);
        this.router.navigate(['auth/profile', userId]);
      });
    }
  }
}
