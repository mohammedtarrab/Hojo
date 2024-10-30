import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  UrlTree,
} from '@angular/router';
import { map, Observable, take } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class GuestGuard implements CanActivate {
  constructor(private router: Router, private auth: AuthService) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    return this.auth.user.pipe(
      take(1),
      map((user) => {
        console.log(user);
        console.log(state.url.includes('guest'));
        if (user === null) {
          return this.handleNoUser(state.url);
        } else {
          const userType = user.user_type?.toLowerCase();
          if (user.status === 1 && user.access_token) {
            return this.handleValidUser(userType, state.url);
          } else {
            if (state.url.includes('guest')) return true;
            return this.handleInvalidUser(state.url);
          }
        }
        return true;
      })
    );
  }

  private handleNoUser(url: string): boolean | UrlTree {
    if (url.includes('guest')) {
      console.log('No user found, staying on guest route');
      return true;
    } else {
      console.log('No user found, redirecting to guest/home');
      return this.router.createUrlTree(['guest/home']);
    }
  }

  private handleValidUser(userType: string, url: string): boolean | UrlTree {
    if (userType === 'company') {
      return this.handleCompanyUser(url);
    } else if (userType === 'specialist') {
      return this.handleSpecialistUser(url);
    } else {
      return this.handleInvalidUser(url);
    }
  }

  private handleCompanyUser(url: string): boolean | UrlTree {
    if (url.includes('company')) {
      console.log('User is valid, staying on company route');
      return true;
    } else {
      console.log('User is valid, redirecting to company route');
      return this.router.createUrlTree(['company']);
    }
  }

  private handleSpecialistUser(url: string): boolean | UrlTree {
    if (url.includes('specialist')) {
      console.log('User is valid, staying on specialist route');
      return true;
    } else {
      console.log('User is valid, redirecting to specialist route');
      return this.router.createUrlTree(['specialist']);
    }
  }

  private handleInvalidUser(url: string): boolean | UrlTree {
    console.log('User is invalid, redirecting to guest/home');
    return this.router.createUrlTree(['guest/home']);
  }
}
