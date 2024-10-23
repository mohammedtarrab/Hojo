import { Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  accessTranslation = availableRoutes.layout;
  @Input('usreType') usreType: string;
  @Input('homePage') homePage: boolean;
  user: any;
  parentRoute: string;
  sub: Subscription;
  private router = inject(Router);
  public service = inject(GuestService);
  public auth = inject(AuthService);
  showFooter: boolean;
  showFooterForce = false;
  ngOnInit(): void {
    this.initializeUserSession();
    const url = this.router.url.toString();
    if (!url.includes('specialist-detail')) {
      this.service.showFooterForce = true;
    }
  }
  onLogoClick(): void {
    this.scrollToTop();
    this.router.navigate([`${this.parentRoute}/`]);
  }
  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
  navigateTo(childRoute) {
    console.log(this.parentRoute);
    console.log(childRoute);
    this.scrollToTop();
    if (this.usreType === 'guest' && childRoute === 'home') {
      this.router.navigate([`${this.parentRoute}/${childRoute}`]);
    }
    this.router.navigate([`${this.parentRoute}/${childRoute}`]);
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
  navigateToHome() {
    this.scrollToTop();
    if (this.usreType !== 'specialist')
      this.router.navigate([`${this.parentRoute}/grants`]);
    else this.router.navigate([`${this.parentRoute}/my-articles`]);
  }
}
