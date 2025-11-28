import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { passwordMatchValidator } from '../../validators/mathching-password.validator';
import { Validation } from '../../validators/validations.validator';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {
  hide1: boolean = true;
  hide2: boolean = true;
  hide3: boolean = true;
  passwordForm: UntypedFormGroup;
  sub: Subscription;
  user_type: string;
  constructor(
    private auth: AuthService,
    private fb: FormBuilder,
    private location: Location
  ) {
    this.buildForm();
  }
  ngOnInit(): void {
    this.user_type = this.auth.userType;
  }
  save() {
    if (this.passwordForm.valid) {
      this.auth.changePassword(this.passwordForm.value).subscribe({
        next: (res) => {
          this.location.back();
        },
        error: () => {
          // this.location.back();
        },
      });
    }
  }
  cancel() {
    this.location.back();
  }
  private buildForm(): void {
    this.passwordForm = this.fb.group(
      {
        old_password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.maxLength(20),
          ],
        ],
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
            Validation.maxlengthConfirmPasswrod
          ],
        ],
      },
      { validators: passwordMatchValidator }
    );
  }
  getControl(control) {
    return this.passwordForm.get(control) as FormControl;
  }
}
