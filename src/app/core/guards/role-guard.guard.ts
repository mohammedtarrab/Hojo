import { Injectable, OnDestroy } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  UrlTree,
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
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    return this.auth.user.pipe(
      take(1),
      map((user) => {
        const idRoute = route.paramMap.get('id');
        if (user?.user_type && user?.email && idRoute) {
          if (user.id !== +idRoute) {
            console.log(user.id !== +idRoute);
            this.router.navigate([`auth/profile/${user.id}`]);
            return true;
          } else {
            return true;
          }
        } else {
          return this.router.createUrlTree(['guest/home']);
        }
      })
    );
    return true;
  }
  ngOnDestroy(): void {
    this.auth.user.unsubscribe();
  }
}
