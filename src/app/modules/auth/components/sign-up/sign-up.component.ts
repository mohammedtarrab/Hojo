import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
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
  constructor(){
    
  }
  ngOnInit(): void {

  }
  validateNumberInput(event: KeyboardEvent): void {
    const invalidChars = ['e', 'E', '+', '-', '='];

    // Prevent invalid characters from being entered
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
      return;
    }

    // Get the current input value
    const input = event.target as HTMLInputElement;
    const value = input.value;

    // Check if the current value is a number
    if (isNaN(Number(value))) {
      event.preventDefault();
    }
  }
}
