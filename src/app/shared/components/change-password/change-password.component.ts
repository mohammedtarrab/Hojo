import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit, OnDestroy {
  hide = true;
  passwordForm: UntypedFormGroup;
  sub: Subscription;
  user_type: string;
  constructor(private auth: AuthService, private fb: FormBuilder) {
    this.buildForm();
  }
  ngOnInit(): void {
    this.user_type = this.auth.userType;
  }
  save() {
    if (this.passwordForm.valid) {
      this.auth.changePassword(this.passwordForm.value).subscribe((res) => {
        this.auth.router.navigate([`${this.auth.userType}/`]);
      });
    }
  }
  cancel() {
    this.auth.router.navigate(['../']);
  }
  private buildForm(): void {
    this.passwordForm = this.fb.group({
      old_password: ['', [Validators.required]],
      new_password: ['', [Validators.required]],
      confirm_password: ['', [Validators.required]],
    });
  }
  getControl(control) {
    return this.passwordForm.get(control) as FormControl;
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
