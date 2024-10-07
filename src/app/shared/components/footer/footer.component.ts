import { Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  accessTransition = availableRoutes.layout;
  sub: Subscription;
  private router = inject(Router);
  public service = inject(GuestService);
  showFooter: boolean;
  showFooterForce = false;
  ngOnInit(): void {
    console.log('footer');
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
}
