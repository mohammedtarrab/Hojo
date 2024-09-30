import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { GuestService } from '../services/guest-service.service';

@Component({
  selector: 'app-guest-layout',
  templateUrl: './guest-layout.component.html',
  styleUrls: ['./guest-layout.component.scss'],
})
export class GuestLayoutComponent implements OnInit, OnDestroy {
  sub: Subscription;
  constructor(
    private auth: AuthService,
    private router: Router,
    private service: GuestService
  ) {}
  ngOnInit(): void {
    this.sub = this.router.events.subscribe((event) => {
      if (this.router.url.includes('/home')) {
        this.service.home = true;
      } else this.service.home = false;
    });
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
