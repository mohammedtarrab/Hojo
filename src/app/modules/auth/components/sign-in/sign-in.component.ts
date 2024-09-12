import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
})
export class SignInComponent implements OnInit {
  accessTranslation = availableRoutes.layout;
  hide: boolean = false;
  loginForm: UntypedFormGroup;

  constructor(private translate: TranslateService, private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      remember: [false],
    });
  }
  ngOnInit(): void {}
  getControl(field: string) {
    return this.loginForm.get(field) as FormControl;
  }
  onSubmit() {
    if (this.loginForm.valid) {
      console.log('this.loginForm.value = ');
      console.log(this.loginForm.value);
      // Handle form submission
    }
  }
}
