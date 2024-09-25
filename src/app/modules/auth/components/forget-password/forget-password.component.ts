import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss'],
})
export class ForgetPasswordComponent {
  accessTranslation = availableRoutes.auth;
  email: FormControl;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private auth: AuthService
  ) {
    this.initailizeForm();
  }
  initailizeForm() {
    this.email = new FormControl('', [Validators.required, Validators.email]);
  }
  getControl() {
    return this.email;
  }
  send() {
    // if (this.email.valid) {
    console.log('res');
      const email = this.getControl().value;
      console.log(email);
      this.auth.getGrants(1).subscribe((res: any) => {
        console.log(res);
      });
    // }
    console.log('res');
  }
  cancle() {
    this.router.navigate([availableRoutes.auth + '/' + availableRoutes.signin]);
  }
}
