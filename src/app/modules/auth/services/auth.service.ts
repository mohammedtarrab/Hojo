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
  limit = 9;
  email: string = 'email123@gmail.com';
  filter: any;
  user = new BehaviorSubject<any | null>(null);
  constructor(
    private endPoint: ApiEndpointsService,
    private http: ApiHttpService,
    private router: Router
  ) {}
  getGrants(params: any): any {
    // Ensure you are only creating the base URL once
    let url = this.endPoint.createUrl(`grants/list`);

    // Create query parameters object to hold the filters and page
    const queryParams: any = {};

    // Add the 'page' parameter separately
    queryParams['page'] = params.page;

    // Loop through the params object to add filters
    if (params && Object.keys(params).length > 0) {
      for (let key in params) {
        if (params[key] && key !== 'page') {
          // Skip 'page' and add valid filters
          if (key !== 'sort' && key !== 'page' && key !== 'order') {
            queryParams[`filter[${key}]`] = params[key]; // Add filters in 'filter[key]' format
          } else {
            queryParams[key] = params[key]; // Add 'sort' directly
          }
        }
      }
    }

    // Send the HTTP GET request with constructed URL and query parameters
    return this.http.get(url, { params: queryParams });
  }
  getTopcis() {
    const url = this.endPoint.createUrl('blog/topics');
    return this.http.get(url, { headers: { skip: 'true' } });
  }
  getArticles(params: any): Observable<any> {
    const queryParams: any = {};
    queryParams['page'] = params.page;
    const url = this.endPoint.createUrlWithQueryParameters(
      'blog/list',
      (qs: QueryStringParameters) => {
        if (params && Object.keys(params).length > 0) {
          for (let key in params) {
            if (params[key] && key !== 'page') {
              // Skip 'page' and add valid filters
              if (key !== 'sort' && key !== 'page') {
                queryParams[`filter[${key}]`] = params[key]; // Add filters in 'filter[key]' format
              } else {
                queryParams[key] = params[key]; // Add 'sort' directly
              }
            }
          }
        }
      }
    );
    // Add the 'page' parameter separately

    // Loop through the params object to add filters

    // Send the HTTP GET request with constructed URL and query parameters
    return this.http.get(url, { params: queryParams });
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
    // Store user as JSON string
  }

  logout() {
    this.user.next(null); // Clear user data
    sessionStorage.removeItem('user'); // Remove from sessionStorage
    this.router.navigate(['/auth/signin']);
  }
  signup(userData) {
    const url = this.endPoint.createUrl('register');
    return this.http.post(url, userData);
  }
  profile(profile) {
    let id;
    this.user.subscribe((res) => {
      console.log(res);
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
}
