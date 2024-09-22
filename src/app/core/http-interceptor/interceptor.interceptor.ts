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
import { AuthenticationService } from '../services/authentication.service';
import { IUser } from '../interfaces/user.interface';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { LoaderService } from '../services/spinner-loading';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { availableRoutes } from '../constants/routes';

@Injectable()
export class AuthInterceptorService
  implements HttpInterceptor, OnInit, OnDestroy
{
  combineParams = new HttpParams();
  translationAccess = availableRoutes.layout;

  constructor(
    private authenticationService: AuthenticationService,
    private translate: TranslateService,
    private route: ActivatedRoute,
    private loaderService: LoaderService,
    private notifier: notifierService
  ) {}

  ngOnInit(): void {
    console.log('tarrab');
  }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    console.log('HttpRequest:', req);
    console.log(next);
    let combineParams = new HttpParams();
    console.log('httpParams:', combineParams);
    if (!(req.url.includes('svg') || req.headers.has('skip'))) {
      this.loaderService.setLoading(true, req.url);
    }
    return this.authenticationService.user.pipe(
      take(1),
      exhaustMap((user) => {
        console.log('user:', user);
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

        return next.handle(modifiedReq).pipe(
          filter(
            (event: HttpEvent<any>): event is HttpResponse<any> =>
              event instanceof HttpResponse
          ),
          map((event: HttpResponse<any>) => {
            if (event instanceof HttpResponse) {
              if (event.status === 200 && event.body?.message) {
                if (event?.body?.is_not_delete?.length > 0)
                  this.notifier.showNotification(
                    event.body.message,
                    'success',
                    true
                  );
                else
                  this.notifier.showNotification(
                    event.body.message,
                    'success',
                    true
                  );
                console.log();
              }
              this.loaderService.setLoading(false, req.url);
            }
            console.log(event);
            if (event.status === 200 && event.body?.message) {
              if (event?.body?.is_not_delete?.length > 0) {
                // Handle your condition
              }
            }
            return event;
          }),
          catchError((error) => {
            if (
              error.status === 422 &&
              error.error.message &&
              !req.headers.has('hideNotification')
            ) {
              // Handle validation error
            }

            if (error.status === 401) {
              this.authenticationService.logout();
            }

            if (error.status === 500) {
              // Handle server error
            } else if (!req.url.includes('svg') && !window.navigator.onLine) {
              // Handle offline error
            }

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
