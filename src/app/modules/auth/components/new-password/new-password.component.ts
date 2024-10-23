import { Component } from '@angular/core';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-password',
  templateUrl: './new-password.component.html',
  styleUrls: ['./new-password.component.scss'],
})
export class NewPasswordComponent {
  accessTranslation = availableRoutes.auth;
  passwordForm: UntypedFormGroup | any;
  code: string = '';
  hide1=true
  hide2=true
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.initailizeForm();
  }
  initailizeForm() {
    this.passwordForm = this.fb.group({
      new_password: ['', [Validators.required, Validators.minLength(8),Validators.maxLength(20)]],
      confirm_password: ['', [Validators.required, Validators.minLength(8),Validators.maxLength(20)]],
    });
  }
  getControl(control) {
    return this.passwordForm.get(control);
  }
  validateInput(event: KeyboardEvent): void {
    const invalidChars = ['e', 'E', '+', '-', '='];
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
    }
  }

  onCodeChanged(code: string) {
    this.code = code;
  }
  onKeydown(event: KeyboardEvent) {
    this.validateInput(event);
  }
  save() {
    if (this.code.length < 4 || this.passwordForm.invalid){
    //  this.passwordForm.markAllAsTouched();
     return 
    }
    else {
      const formData = {
        email: this.auth.email,
        password: this.passwordForm.value.new_password,
        password_conifrmation: this.passwordForm.value.confirm_password,
        code: this.code,
      };
      this.auth.newPassword(formData).subscribe((res) => {
        this.router.navigate(['guest/']);
      });
    }
  }
  cancle() {
    this.router.navigate([availableRoutes.auth + '/' + availableRoutes.signin]);
  }
}
