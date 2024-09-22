import { Component } from '@angular/core';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';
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
  constructor(private fb: FormBuilder, private auth: AuthService,private router:Router) {
    this.initailizeForm();
  }
  initailizeForm() {
    this.passwordForm = this.fb.group({
      new_password: ['', [Validators.required, Validators.minLength(6)]],
      confirm_password: ['', [Validators.required, Validators.minLength(6)]],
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
    console.log(this.getControl('new_password'));
    console.log(this.passwordForm.invalid);
    if (this.code.length < 4 || this.passwordForm.invalid) return;
    else {
      const formData = {
        newPassword: this.passwordForm.value.new_password,
        confirmPassword: this.passwordForm.value.confirm_password,
        code: this.code,
      };
      this.auth.getArticles().subscribe((res) => {});
    }
  }
  cancle() {
    this.router.navigate([availableRoutes.auth + '/' + availableRoutes.signin]);
  }
}
