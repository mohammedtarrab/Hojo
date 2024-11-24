import { Injectable, OnDestroy, OnInit } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpResponse,
  HttpParams,
  HttpEvent,
} from '@angular/common/http';
import { take, exhaustMap, map, filter } from 'rxjs/operators';
import { catchError } from 'rxjs/operators';
import { Subscription, throwError, Observable } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { LoaderService } from '../services/spinner-loading';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { availableRoutes } from '../constants/routes';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Injectable()
export class AuthInterceptorService
  implements HttpInterceptor, OnInit, OnDestroy
{
  combineParams = new HttpParams();
  translationAccess = availableRoutes.layout;
  user: any;
  constructor(
    private authenticationService: AuthService,
    private translate: TranslateService,
    private route: ActivatedRoute,
    private loaderService: LoaderService,
    private notifier: notifierService
  ) {}

  ngOnInit(): void {
    // this.user = JSON.parse(localStorage.getItem('user'))
  }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    let combineParams = new HttpParams();
    const storedUser =
      localStorage.getItem('user') || sessionStorage.getItem('user');
    if (storedUser) {
      this.authenticationService.user.next(JSON.parse(storedUser));
    } else {
      this.authenticationService.user.next(null);
    }

    if (!(req.url.includes('svg') || req.headers.has('skip'))) {
      this.loaderService.setLoading(true, req.url);
    }
    // else this.loaderService.setLoading(false, req.url);
    // if (req.headers.has('skip')) {
    //   this.loaderService.setLoading(false, req.url);
    // }
    return this.authenticationService.user.pipe(
      take(1),
      exhaustMap((user) => {
        let modifiedReq: HttpRequest<any>;
        if (!req.url.includes('svg')) {
          modifiedReq = req.clone({
            setHeaders: {
              Accept: 'application/json',
              'Access-Control-Allow-Origin': '*',
              'Accept-Language': this.getCurrentLanguage() || 'jp',
              authorization: 'Bearer ' + user?.access_token,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            },
          });
        } else {
          modifiedReq = req.clone({
            setHeaders: {
              Accept: 'application/json',
              'Access-Control-Allow-Origin': '*',
              'Accept-Language': this.getCurrentLanguage() || 'jp',
              authorization: 'Bearer ' + user?.access_token,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            },
            params: combineParams,
          });
        }

        return next
          .handle(modifiedReq)
          .pipe(
            filter(
              (event: HttpEvent<any>): event is HttpResponse<any> =>
                event instanceof HttpResponse
            ),
            map((event: HttpResponse<any>) => {
              if (event instanceof HttpResponse) {
                if (event.status === 200 && event.body?.message) {
                  // if (event?.body?.is_not_delete?.length > 0)
                  this.notifier.showNotification(
                    event.body.message,
                    'success',
                    true
                  );
                  // else {
                  //   if (event.status !== 200 && event.body?.message)
                  //     this.notifier.showNotification(
                  //       event.body.message,
                  //       'error',
                  //       true
                  //     );
                  // }
                  // else
                  //   this.notifier.showNotification(
                  //     event.body.message,
                  //     'success',
                  //     true
                  //   );
                }
                this.loaderService.setLoading(false, req.url);
              }
              return event;
            }),
            catchError((error) => {
              // if (
              //   error.status === 422 &&
              //   error.error.message &&
              //   !req.headers.has('hideNotification')
              // ) {
              //   // Handle validation error
              // }

              if (error.status === 401) {
                this.authenticationService.clear();
              }
              if (error.status === 403 && this.authenticationService.token) {
                const user = this.authenticationService.userType.toLowerCase();
                this.authenticationService.router.navigate([
                  `${this.authenticationService.userType.toLowerCase()}`,
                ]);
              }

              if (error.status === 500) {
                this.notifier.showNotification(
                  this.translate.instant('notification.internal-error'),
                  'error'
                );
              } else if (!req.url.includes('svg') && !window.navigator.onLine) {
                this.notifier.showNotification(
                  this.translate.instant('notification.network-error'),
                  'warning'
                );
              }
              if (error?.error?.message) {
                this.notifier.showNotification(
                  this.translate.instant(error?.error?.message),
                  'error'
                );
              }
              this.loaderService.setLoading(false, error?.url);
              return throwError(() => error);
            })
          )
          .pipe(
            catchError((error) => {
              this.loaderService.setLoading(false, req.url);
              return throwError(() => error);
            })
          );
      })
    );
  }

  getCurrentLanguage(): string {
    if (this.translate.currentLang) return this.translate.currentLang;
    else return this.translate.getDefaultLang();
  }
  ngOnDestroy(): void {}
}
