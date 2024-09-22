import { Component, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';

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
  verifyData: { email: any; code: any };
  constructor(private fb: FormBuilder, public auth: AuthService) {}
  ngOnInit(): void {}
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
      console.log(this.verifyData);
      // this.auth.vertifyCode().subscribe((res) => {
      //   // console.log(res);
      // });
    }
  }
}
