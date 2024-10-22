import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DialogService } from '../../services/dialog.service';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { LogoutComponent } from '../logout/logout.component';
import { WorkExperienceDialogComponent } from '../../dialog/work-experience-dialog/work-experience-dialog.component';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
export interface profileDetails {
  id: any;
  email: any;
  first_name: any;
  last_name: any;
  phone_number: any;
  mobile_number: any;
  bio: any;
  city: any;
  area: any;
  number_of_employee: any;
  Status: any;
  image: any;
  industry: any;
  following_count: any;
  followers_count?: any;
  experiences_count?: any;
}
@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss'],
})
export class MyProfileComponent implements OnInit {
  activeLanguage: string;
  profileDetails: profileDetails | null = null; // Initialize as null
  experience: any[];
  constructor(
    private translate: TranslateService,
    private dialog: DialogService,
    public auth: AuthService,
    private guestService: GuestService
  ) {
    this.activeLanguage = this.translate.currentLang;
  }
  ngOnInit(): void {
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
    this.auth.router.navigate([`${user_type}/${component}/${user_id}`]);
  }
  get UserType() {
    let user = JSON.parse(localStorage.getItem('user') as any);
    return user ? user : JSON.parse(sessionStorage.getItem('user') as any);
  }
  userDetails() {
    this.auth.getUserDetails(true).subscribe({
      next: (res) => {
        this.experience = res?.data?.experience;
        const { following, ...dataWithoutFollowing } = res.data;
        this.guestService.following = following;
        this.profileDetails = dataWithoutFollowing;
        this.experience = dataWithoutFollowing.experience;
        console.log(this.profileDetails);
        console.log(res.data);
      },
      error: () => {
        this.profileDetails = null;
        this.auth.dialog.closeAll();
      },
    });
  }
  ViewExperience() {
    this.dialog.openDialog(WorkExperienceDialogComponent, {
      size: 'xl',
      data: this.experience,
    });
  }
  navigate(person) {
    console.log(this.auth.userType);
    if (this.auth.userType !== 'company') {
      this.auth.dialog.closeAll();
      this.guestService.activeList = person;
      this.auth.router.navigate([
        `${this.auth.userType}/specialist-details/`,
        this.auth.userID,
      ]);
    } else {
      console.log('abu hussain');
      this.guestService.activeList = 'following';
      this.guestService.sourceComponent = 'profile';
      this.auth.dialog.closeAll();
      this.auth.router.navigate(['company/my-following']);
    }
  }
}
