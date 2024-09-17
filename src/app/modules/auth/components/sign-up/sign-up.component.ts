import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignUpComponent implements OnInit {
  accessTranslation = availableRoutes.layout;
  control = new FormControl('');
  hide: boolean = false;
  signupForm: UntypedFormGroup;
  constructor(private fb: FormBuilder) {}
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
    console.log(this.signupForm.value);
  }
  createSignupForm() {
    this.signupForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: [
        '',
        [Validators.required, Validators.minLength(6), Validators.email],
      ],
      phoneNumber: ['', [Validators.required]],
      mobileNumber: ['', [Validators.required]],
      password: ['', [Validators.required]],
      agree: [false],
    });
  }

  getControl(control: string): FormControl {
    return this.signupForm.get(control) as FormControl;
  }
}
