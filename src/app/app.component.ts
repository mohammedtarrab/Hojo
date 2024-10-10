import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MatIconRegistry, MatIconModule } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { AuthenticationService } from './core/services/authentication.service';
import { TranslateService } from '@ngx-translate/core';
import { icons } from './core/icons';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { GuestService } from './modules/guest/services/guest-service.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],

})
export class AppComponent implements OnInit {
  title = 'Hojo';
  numbers: any[] = [];
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer,
    private authenticationService: AuthenticationService,
    private translate: TranslateService,
    private router: Router,
    private guest: GuestService
  ) {
    this.setAppLanguage();
  }
  ngOnInit(): void {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // console.log('Navigation ended:', event.url);
      }
    });
    icons.forEach((icon) => {
      this.matIconRegistry.addSvgIcon(
        icon.name,
        this.domSanitizer.bypassSecurityTrustResourceUrl(icon.url)
      );
    });
  }
  setAppLanguage() {
    const lang = localStorage.getItem('lang');
    if (lang === 'null' || lang === null || !lang) {
      this.translate.setDefaultLang('en');
      this.translate.use('en');
      this.document.documentElement.lang = 'en';
    } else {
      this.translate.setDefaultLang(lang);
      this.translate.use(lang);
      this.document.documentElement.lang = 'en';
    }
  }
  changeLang() {
    let lang = this.translate.currentLang;
    lang === 'jp' ? (lang = 'en') : (lang = 'jp');
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
  }
}
