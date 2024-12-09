import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-admin-layoute',
  templateUrl: './admin-layoute.component.html',
  styleUrls: ['./admin-layoute.component.scss'],
})
export class AdminLayouteComponent {
  drawer;

  constructor(private translate: TranslateService) {}

  change(e) {

    setTimeout(() => {
      this.drawer = e;
    }, 0);
  }

  /**
   * Toggles the language between Japanese and English.
   */
  toggleLanguage() {
    if (this.translate.currentLang === 'ja') {
      this.translate.use('en');
    } else {
      this.translate.use('ja');
    }
  }
}
