import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { DialogService } from '../../services/dialog.service';
import { SavedArticleComponent } from '../saved-article/saved-article.component';
import { MatDialog } from '@angular/material/dialog';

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
    this.parentRoute = this.usreType ? this.usreType.toLowerCase() : 'guest';
    console.log(this.parentRoute);
    this.auth.user.subscribe((user) => {
      if (user) this.usreType = user.user_type;
      else this.usreType = 'guest';
    });
    // const user = localStorage?.getItem('user');
    // if (user) this.user = JSON.parse(user);
    // console.log(this.user);
  }

  signIn() {
    this.router.navigate(['auth/sign-in']); // Changed to absolute path for testing
  }

  signUp() {
    this.router.navigate(['auth/sign-up']); // Use relative path from current route
  }
  navigateTo(childRoute) {
    if (this.usreType === 'guest' && childRoute === 'home') {
      this.router.navigate([`${this.parentRoute}/${childRoute}`]);
    }
    this.router.navigate([`${this.parentRoute}/${childRoute}`]);
  }
  navigateToHome() {
    if (this.usreType === 'guest')
      this.router.navigate([`${this.parentRoute}/grants`]);
    else this.router.navigate([`${this.parentRoute}/my-articles`]);
  }
  articleSaved() {
    const dialogRef = this.dialog.open(SavedArticleComponent, {
      width: '380px', // Set dialog width
      height: '540px', // Set dialog height
      position: { top: '90px', right: '150px' }, // Control dialog position
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
    });
  }
}
