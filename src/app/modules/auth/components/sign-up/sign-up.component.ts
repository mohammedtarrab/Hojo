import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignUpComponent implements OnInit{
  accessTranslation = availableRoutes.layout;
  control = new FormControl('')
  hide: boolean = false;
  loginForm!:UntypedFormGroup;
  constructor(private fb:FormBuilder,){
  }
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      remember: [false],
    });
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
  }

