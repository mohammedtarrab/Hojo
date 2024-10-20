import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, take, catchError } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AuthenticationService } from '../services/authentication.service';
import { availableRoutes } from '../constants/routes';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard {
  constructor(
    private authenticationService: AuthenticationService,
    private router: Router,
    private auth: AuthService
  ) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.auth.user.pipe(
      take(1),
      map((user) => {
        console.log('ss');
        const role = route.params['role'];
        // Check if the route is for specialists and the user's role matches
        if (user && user.email&&user.user_type==='Specialist') {
          return true;
        } else {
          // Redirect to guest home if not a specialist
          this.router.navigate(['guest/home']);
          return false;
        }
      })
    );
  }
}
// canActivate(
//   route: ActivatedRouteSnapshot,
//   state: RouterStateSnapshot
// ): Observable<boolean | UrlTree> {
//   return this.authenticationService.user.pipe(
//     take(1), // Only take the first value emitted
//     map((user) => {
//       const isAuth = !!user; // Check if the user is authenticated
//       console.log(isAuth);
//       console.log(state);
//       const isPublicRoute =
//         state.url.includes('/login') ||
//         state.url.includes('/reset-password') ||
//         state.url.includes('/forgot-password');

//       if (isAuth && isPublicRoute) {
//         console.log('2');
//         // Redirect authenticated users trying to access public routes
//         return this.router.createUrlTree([`/${availableRoutes.layout}`]);
//       }

//       if (!isAuth && !isPublicRoute) {
//         console.log('Not Found User');
//         // Redirect unauthenticated users trying to access protected routes
//         // this.logout();
//         return true;
//       }

//       // If the user is authenticated and accessing private routes or unauthenticated and accessing public routes, allow access
//       return true;
//     }),
//     catchError((error) => {
//       console.error('Error occurred in AuthGuard:', error);
//       return of(this.router.createUrlTree(['/login']));
//     })
//   );
// }
//   canActivate(): boolean {
//     const userEmail = localStorage.getItem('userEmail'); // or get it from a service
//     const token = localStorage.getItem('token'); // or from a service

//     // Check if the user is authenticated
//     if (userEmail && token) {
//       return true; // Allow access to LayoutModule
//     } else {
//       // Redirect to the auth module if not authenticated
//       this.router.navigate(['/auth']);
//       return false; // Block access to LayoutModule
//     }
//   }
// }
