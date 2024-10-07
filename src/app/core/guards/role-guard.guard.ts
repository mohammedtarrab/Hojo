import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const role = route.params['role'];
    // Check if the role is either 'specialist' or 'company'
    // if (role === 'specialist' || role === 'company') {
    //   return true; // Allow navigation
    // } else {
    //   this.router.navigate(['auth/sign-up']); // Redirect to a default route if the role is invalid
    //   return false; // Prevent navigation
    // }
    return true;
  }
}
