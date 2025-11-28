import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { passwordMatchValidator } from 'src/app/shared/validators/mathching-password.validator';
import { Validation } from 'src/app/shared/validators/validations.validator';

@Component({
  selector: 'admin-change-password',
  templateUrl: './admin-change-password.component.html',
  styleUrls: ['./admin-change-password.component.scss'],
})
export class AdminChangePasswordComponent implements OnInit {
  hide1: boolean = true;
  hide2: boolean = true;
  hide3: boolean = true;
  passwordForm: UntypedFormGroup;
  constructor(private fb: FormBuilder) {
    this.buildForm();
  }
  ngOnInit(): void {}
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
            Validation.maxlengthConfirmPasswrod,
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
