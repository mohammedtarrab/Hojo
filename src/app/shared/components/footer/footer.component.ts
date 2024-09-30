import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  accessTransition = availableRoutes.layout;
  private router = inject(Router);
  private service = inject(GuestService);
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
