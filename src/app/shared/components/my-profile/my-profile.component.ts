import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DialogService } from '../../services/dialog.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { LogoutComponent } from '../logout/logout.component';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss'],
})
export class MyProfileComponent {
  activeLanguage: string;
  constructor(
    private translate: TranslateService,
    private dialog: DialogService,
    private auth: AuthService
  ) {
    this.activeLanguage = this.translate.currentLang;
  }
  changeLang(language: string): void {
    this.activeLanguage = language;
    let lang = this.translate.currentLang;
    lang === 'jp' ? (lang = 'en') : (lang = 'jp');
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
  }
  logout() {
    this.dialog
      .openDialog(LogoutComponent, {
        size: 'm',
      })
      .subscribe((res) => {
        if (res) {
          this.auth.logout();
        }
      });
  }
  navigateToEditProfile() {
    const user_type = this.UserType.user_type;
    const user_id = this.UserType.id;
    this.auth.dialog.closeAll();
    this.auth.router.navigate([`${user_type}/edit-profile/${user_id}`]);
  }
  get UserType() {
    return JSON.parse(localStorage.getItem('user') as any);
  }
}
