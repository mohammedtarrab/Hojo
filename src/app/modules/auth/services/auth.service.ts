import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Articles, GrantsApiResponse } from '../interfaces/auth.interface';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  page = 1;
  email: any;
  filter: any;
  user = new BehaviorSubject<any | null>(null);
  constructor(
    private endPoint: ApiEndpointsService,
    private http: ApiHttpService,
    private router: Router
  ) {}
  getGrants(params: any): any {
    let url = this.endPoint.createUrl(`grants/list`);
    const queryParams: any = {};
    queryParams['page'] = params.page;
    if (params && Object.keys(params).length > 0) {
      for (let key in params) {
        if (params[key] && key !== 'page') {
          if (key === 'sort' || key === 'order') {
            queryParams[`${key}`] = params[key];
          }
          if (key !== 'sort' && key !== 'page' && key !== 'order') {
            queryParams[`filter[${key}]`] = params[key];
          }
        }
      }
    }

    return this.http.get(url, { params: queryParams });
  }
  getTopcis() {
    const url = this.endPoint.createUrl('blog/topics');
    return this.http.get(url, { headers: { skip: 'true' } });
  }
  getArticles(params: any): Observable<any> {
    const url = this.endPoint.createUrlWithQueryParameters(
      'blog/list',
      (qs: QueryStringParameters) => {
        if (params && Object.keys(params).length > 0) {
          for (let key in params) {
            if (params[key] && key !== 'page') {
              qs.push(`filter[${key}]`, params[key]);
            }
          }
          qs.push('page', params['page']);
        }
      }
    );

    return this.http.get(url);
  }
  resendCode(): Observable<any> {
    const url = this.endPoint.createUrl('resend-activation-code');
    return this.http.post(url, { email: this.email });
  }
  vertifyCode(code): Observable<any> {
    const url = this.endPoint.createUrl('activate/account');
    return this.http.post(url, code);
  }
  getSpecialists(page): any {
    const url = this.endPoint.createUrl(`dashboard/?page=${page}`);
    return this.http.get(url);
  }
  signin(loginData: any): Observable<any> {
    const url = this.endPoint.createUrl('login');
    return this.http.post(url, loginData);
  }

  logout() {
    localStorage.clear();
    this.user.next(null);
    this.router.navigate(['auth/sign-in']);
  }
  signup(userData) {
    const url = this.endPoint.createUrl('register');
    return this.http.post(url, userData);
  }
  profile(profile) {
    let id;
    this.user.subscribe((res) => {
      id = res.id;
    });
    const url = this.endPoint.createUrlWithPathVariables(
      'company/update/profile',
      id
    );
    return this.http.post(url, profile);
  }
  forgetPassword(email) {
    const url = this.endPoint.createUrl('password/reset/code');
    return this.http.post(url, { email: email });
  }
  newPassword(data) {
    const url = this.endPoint.createUrl('reset/password');
    return this.http.post(url, data);
  }
  savedPost() {
    const url = this.endPoint.createUrl('saved/list');
    return this.http.get(url, { headers: { skip: 'true' } });
  }
}
