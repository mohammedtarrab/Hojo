import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { DialogService } from '../../services/dialog.service';
import { SavedArticleComponent } from '../saved-article/saved-article.component';
import { MatDialog } from '@angular/material/dialog';
import { MyProfileComponent } from '../my-profile/my-profile.component';
import { map, take, tap } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  accessTranslation = availableRoutes.layout;
  @Input('usreType') usreType: string;
  @Input('homePage') homePage: boolean;
  parentRoute: string;
  activeLanguage: string;
  user: any;
  constructor(
    public router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private translate: TranslateService,
    // private dialog: DialogService,
    private dialog: MatDialog
  ) {
    this.activeLanguage = this.translate.currentLang;
  }
  ngOnInit(): void {
    // this.auth.user.pipe(
    //   take(1),
    //   tap((res) => {
    //     if (res && !!res.access_token) {
    //       this.usreType = res.user_type.toLowerCase();
    //       this.parentRoute = res.user_type.toLowerCase();
    //     } else {
    //       this.usreType = 'guest';
    //       this.parentRoute = 'guest';
    //     }
    //   })
    // );
    this.initializeUserSession();
  }

  signIn() {
    this.router.navigate(['auth/sign-in']); // Changed to absolute path for testing
  }

  signUp() {
    this.router.navigate(['auth/sign-up']); // Use relative path from current route
  }
  navigateTo(childRoute) {
    this.router
      .navigate([`${this.parentRoute}/${childRoute}`])
      .then((success) => {
        if (success) {
        } else {
        }
      });
  }
  navigateToHome() {
    if (this.usreType !== 'specialist')
      this.router.navigate([`${this.parentRoute}/grants`]);
    else this.router.navigate([`${this.parentRoute}/my-articles`]);
  }
  articleSaved() {
    const dialogRef = this.dialog.open(SavedArticleComponent, {
      width: '380px', // Set dialog width
      height: '540px', // Set dialog height
      position: { top: '90px', right: '125px' }, // Control dialog position
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }
  myProfile() {
    const dialogRef = this.dialog.open(MyProfileComponent, {
      width: '332px',
      height: '90vh',
      position: { top: '75px', right: '125px' }, // Control dialog position
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }
  initializeUserSession() {
    const storedUser =
      localStorage.getItem('user') || sessionStorage.getItem('user');
    const defaultRoute = 'guest';

    if (storedUser) {
      const { access_token, status, user_type } = JSON.parse(storedUser);

      if (status === 1 && access_token) {
        this.usreType = this.parentRoute = user_type.toLowerCase();
      } else {
        this.usreType = this.parentRoute = defaultRoute;
      }
    } else {
      this.usreType = this.parentRoute = defaultRoute;
    }
  }
}
