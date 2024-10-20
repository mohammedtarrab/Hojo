import { Injectable, OnDestroy } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate, OnDestroy {
  sub: Subscription;
  constructor(private router: Router, private auth: AuthService) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.auth.user.pipe(
      take(1),
      map((user) => {
        console.log(user);
        if (!user) this.router.navigate(['guest/home']);
        const id = route.params['id'];
        // Check if the route is for specialists and the user's role matches
        if (user?.user_type && user?.user_type === 'Specialist') {
          return true;
        } else {
          // this.auth.user.next(null);
          // localStorage.clear();
          this.router.navigate(['guest/home']);
          return true;
        }
      })
    );
  }
  ngOnDestroy(): void {
    this.auth.user.unsubscribe();
  }
}
// Check if the role is either 'specialist' or 'company'
// if (role === 'specialist' || role === 'company') {
//   return true; // Allow navigation
// } else {
//   this.router.navigate(['auth/sign-up']); // Redirect to a default route if the role is invalid
//   return false; // Prevent navigation
// }
