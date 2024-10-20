import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { DialogService } from '../../services/dialog.service';
import { SavedArticleComponent } from '../saved-article/saved-article.component';
import { MatDialog } from '@angular/material/dialog';
import { MyProfileComponent } from '../my-profile/my-profile.component';
import { map, take, tap } from 'rxjs';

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
  user: any;
  constructor(
    public router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,
    // private dialog: DialogService,
    private dialog: MatDialog
  ) {}
  ngOnInit(): void {
    this.auth.user.pipe(
      take(1),
      tap((res) => {
        if (res) {
          this.usreType = res.user_type.toLowerCase();
          this.parentRoute = res.user_type.toLowerCase();
        } else {
          this.usreType = 'guest';
          this.parentRoute = 'guest';
        }
      })
    );
    this.user = localStorage.getItem('user');
    if (this.user) this.user = JSON.parse(this.user);
    else {
      this.user = JSON.parse(sessionStorage.getItem('user') as any);
    }
    if (this.user) {
      this.usreType = this.user.user_type.toLowerCase();
      this.parentRoute = this.user.user_type.toLowerCase();
    } else {
      this.usreType = 'guest';
      this.parentRoute = 'guest';
    }
  }

  signIn() {
    this.router.navigate(['auth/sign-in']); // Changed to absolute path for testing
  }

  signUp() {
    this.router.navigate(['auth/sign-up']); // Use relative path from current route
  }
  navigateTo(childRoute) {
    console.log(this.parentRoute);
    console.log(childRoute);
    this.router
      .navigate([`${this.parentRoute}/${childRoute}`])
      .then((success) => {
        if (success) {
          console.log('Navigation to ' + childRoute + ' successful');
        } else {
          console.log('Navigation failed');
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
      width: '332px', // Set dialog width
      height: '560px', // Set dialog height
      position: { top: '75px', right: '125px' }, // Control dialog position
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }
}
