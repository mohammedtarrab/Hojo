import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent implements OnInit {
  drawer;

  constructor(private translate: TranslateService) {}
  ngOnInit(): void {}
  change(e) {
    setTimeout(() => {
      this.drawer = e;
    }, 0);
  }

  /**
   * Toggles the language between Japanese and English.
   */
  toggleLanguage() {
    if (this.translate.currentLang === 'jp') {
      this.translate.use('en');
    } else {
      this.translate.use('jp');
    }
  }
}
