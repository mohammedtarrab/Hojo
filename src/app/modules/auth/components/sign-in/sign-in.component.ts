import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { emailValidator } from 'src/app/shared/validators/email.validator';
@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
})
export class SignInComponent implements OnInit {
  accessTranslation = availableRoutes.auth;
  hide: boolean = true;
  loginForm: UntypedFormGroup;
  load = false;
  constructor(
    private translate: TranslateService,
    private fb: FormBuilder,
    public auth: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, emailValidator]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(20),
        ],
      ],
      remember: [false],
    });
  }
  ngOnInit(): void {}
  getControl(field: string) {
    return this.loginForm.get(field) as FormControl;
  }
  signin() {
    if (this.loginForm.valid) {
      this.load = true;
      const remember: boolean = this.loginForm.value.remember;
      const data = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password,
        remember_me: this.loginForm.value.remember,
      };
      this.auth.signin(data).subscribe({
        next: (res) => {
          const userData = res.data;
          this.auth.intialUserDetail(res.data);
          if (remember) {
            localStorage.setItem('user', JSON.stringify(userData));
          } else sessionStorage.setItem('user', JSON.stringify(userData));
          this.auth.user.next(userData);
          this.load = false;
          if (userData.user_type === 'Specialist') {
            this.router.navigate(['specialist/my-articles'],{ replaceUrl: true });
          } else if (userData.user_type === 'Company')
            this.router.navigate(['company/grants',{ replaceUrl: true }]);
          else if (userData.user_type === 'SystemAdmin')
            this.router.navigate(['admin',{ replaceUrl: true }]);
        },
        error: () => {
          this.load = false;
        },
      });
    }
  }
}
