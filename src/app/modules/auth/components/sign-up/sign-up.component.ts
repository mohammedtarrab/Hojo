import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { emailValidator } from 'src/app/shared/validators/email.validator';
import { passwordMatchValidator } from 'src/app/shared/validators/mathching-password.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { noWhitespaceValidator } from 'src/app/shared/validators/noWhitespace.validator';
import { Validation } from 'src/app/shared/validators/validations.validator';
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignUpComponent implements OnInit {
  accessTranslation = availableRoutes.auth;
  control = new FormControl('');
  hide: boolean = true;
  hide1: boolean = true;
  signupForm: UntypedFormGroup;
  constructor(
    private fb: FormBuilder,
    public auth: AuthService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.createSignupForm();
  }
  validateNumberInput(event: KeyboardEvent): void {
    const invalidChars = ['e', 'E', '+', '-', '='];
    // Prevent invalid characters from being entered
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
      return;
    }
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (isNaN(Number(value))) {
      event.preventDefault();
    }
  }
  signUp() {
    if (this.signupForm.invalid || this.getControl('agree').value === false) {
      this.signupForm.markAllAsTouched();
      this.getControl('agree').touched
      return;
    }
    this.auth.signup(this.signupForm.value).subscribe({
      next: (res) => {
        if (res && res.data) {
          // const data = JSON.stringify(res.data);
          // localStorage.setItem('user', data);
          // this.auth.user.next(res.data);
          const data = {
            email: res.data.email,
            user_type: res.data.user_type.toLowerCase(),
            id: res.data.id,
          };
          this.auth.intialUserDetail(data);
          sessionStorage.setItem('user', JSON.stringify(res.data));
          this.router.navigate(['auth/verification-code']);
        }
      },
    });
  }
  createSignupForm() {
    this.signupForm = this.fb.group(
      {
        
        first_name: ['', [Validators.required,noWhitespaceValidator()]],
        last_name: ['', [Validators.required,noWhitespaceValidator()]],
        email: ['', [Validators.required, emailValidator]],
        phone_number: ['', [Validators.required, NumberValidator.onlyNumbers]],
        mobile_number: ['', [Validators.required, NumberValidator.onlyNumbers]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.maxLength(20),
          ],
        ],
        password_confirmation: [
          '',
          [
            Validators.required,
            Validation.minlengthConfirmPasswrod,
            Validation.maxlengthConfirmPasswrod,
          ],
        ],
        agree: [false],
        user_type: ['1'],
      },
      { validators: passwordMatchValidator } // Apply the custom validator here
    );
  }

  getControl(control: string): FormControl {
    return this.signupForm.get(control) as FormControl;
  }
}
