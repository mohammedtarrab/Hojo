import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { LogoutComponent } from 'src/app/shared/components/logout/logout.component';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
import { AdminService } from '../../admin-service.service';
export interface profileDetails {
  id: any;
  email: any;
  name: any;
  image: any;
}
@Component({
  selector: 'app-admin-profile',
  templateUrl: './admin-profile.component.html',
  styleUrls: ['./admin-profile.component.scss'],
})
export class AdminProfileComponent implements OnInit {
  activeLanguage: string;
  profileDetails: profileDetails | null = null;
  experience: any[];
  constructor(
    private translate: TranslateService,
    private dialog: DialogService,
    public auth: AuthService,
    private service: AdminService
  ) {
    this.activeLanguage = this.translate.currentLang;
  }
  ngOnInit(): void {
    console.log('hello');
    this.userDetails();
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
  navigateToEditProfile(component) {
    const user_type = this.UserType.user_type;
    const user_id = this.UserType.id;
    this.auth.dialog.closeAll();
    console.log(
      this.auth.router.navigate([`dashbaord/${component}/${user_id}`])
    );
    this.auth.router.navigate(['dashboard/edit-profile-admin']);
  }
  get UserType() {
    let user = JSON.parse(localStorage.getItem('user') as any);
    return user ? user : JSON.parse(sessionStorage.getItem('user') as any);
  }
  userDetails() {
    this.service.getAdminProfile().subscribe({
      next: (res) => {
        this.profileDetails = res.data;
      },
      error: () => {
        this.profileDetails = null;
        this.auth.dialog.closeAll();
      },
    });
  }
}
