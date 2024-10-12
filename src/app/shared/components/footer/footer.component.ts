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
    this.parentRoute = this.usreType ? this.usreType.toLowerCase() : 'guest';
    // const user = localStorage?.getItem('user');
    // if (user) this.user = JSON.parse(user);
    const url = this.router.url.toString();
    if (!url.includes('specialist-detail')) {
      this.service.showFooterForce = true;
      this.showFooterForce = this.service.showFooterForce;
    }
    this.sub = this.service.showFooter.subscribe((res) => {
      if (!res) this.service.showFooterForce = false;
      this.showFooter = res;
    });
  }
  onLogoClick(): void {
    if (this.service.home) {
      this.scrollToTop();
    } else {
      this.router.navigate(['/guest/home']);
    }
  }
  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
  navigateTo(childRoute) {
    this.scrollToTop();
    if (this.usreType === 'guest' && childRoute === 'home') {
      this.router.navigate([`${this.parentRoute}/${childRoute}`]);
    }
    this.router.navigate([`${this.parentRoute}/${childRoute}`]);
  }
  navigateToHome() {
    this.scrollToTop();
    if (this.usreType === 'guest')
      this.router.navigate([`${this.parentRoute}/grants`]);
    else this.router.navigate([`${this.parentRoute}/my-articles`]);
  }
}
