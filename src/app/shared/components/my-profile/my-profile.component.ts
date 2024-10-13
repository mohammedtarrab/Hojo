import { Component } from '@angular/core';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss'],
})
export class MyProfileComponent {
  activeLanguage: string;
  setActiveLanguage(language: string): void {
    this.activeLanguage = language;
  }
}
