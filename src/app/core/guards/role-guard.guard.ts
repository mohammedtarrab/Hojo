import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  constructor(private router: Router, private auth: AuthService) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.auth.user.pipe(
      map((user) => {
        if(!user) this.router.navigate(['guest/home'])
        console.log(user);
        const id = route.params['id'];
        // Check if the route is for specialists and the user's role matches
        if (user?.user_type && user?.user_type === 'Specialist') {
          return true;
        } else {
          // this.auth.user.next(null);
          // localStorage.clear();
          this.router.navigate(['guest/home']);
          return false;
        }
      })
    );
  }
}
// Check if the role is either 'specialist' or 'company'
// if (role === 'specialist' || role === 'company') {
//   return true; // Allow navigation
// } else {
//   this.router.navigate(['auth/sign-up']); // Redirect to a default route if the role is invalid
//   return false; // Prevent navigation
// }
