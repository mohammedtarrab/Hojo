import { Injectable, Type } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { Location } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  page = 1;
  email: any;
  userType: string;
  userID: any;
  token: string;
  filter: any;
  skip = { headers: { skip: 'true' } };
  user = new BehaviorSubject<any | null>(null);
  bookmark$ = new BehaviorSubject<any | null>(null);
  user$ = new Subject<void>().asObservable();

  constructor(
    private endPoint: ApiEndpointsService,
    private http: ApiHttpService,
    public router: Router,
    public dialog: MatDialog,
    public location: Location,
    private translate: TranslateService
  ) {
    const user = JSON.parse(
      (localStorage.getItem('user') || sessionStorage.getItem('user')) as any
    );
    if (user) {
      this.intialUserDetail(user);
    }
  }

  intialUserDetail(data: any) {
    if (data) {
      this.email = data.email;
      this.userType = data.user_type.toLowerCase();
      this.userID = data.id;
      this.token = data.access_token;
    }
  }
  logoutAuto() {
    this.user.subscribe({
      next: (res) => {
        if (res) {
          this.userType = res.user_type.toLowerCase();
          if (this.userType === 'company') this.router.navigate(['company/']);
          if (this.userType === 'specialist')
            this.router.navigate(['specialist/']);
        } else {
          this.userType = 'guest';
          this.router.navigate(['auth/sign-in']);
        }
      },
    });
  }

  getGrants(params: any): any {
    let url = this.endPoint.createUrl(`grants/list`);
    const queryParams: any = {};
    queryParams['page'] = params.page;
    if (params && Object.keys(params).length > 0) {
      for (let key in params) {
        if (
          (params[key] && key !== 'page') ||
          (key !== 'page' && typeof params[key] === 'number')
        ) {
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
  getGrantType() {
    const url = this.endPoint.createUrl('grant/types/list');
    return this.http.get(url, { headers: { skip: 'true' } });
  }
  getArticles(params: any): Observable<any> {
    const url = this.endPoint.createUrlWithQueryParameters(
      'blog/list',
      (qs: QueryStringParameters) => {
        if (params && Object.keys(params).length > 0) {
          for (let key in params) {
            if (key === 'order' && typeof params[key] === 'number')
              qs.push(key, params[key]);
            if (params[key] && key !== 'page' && key !== 'order') {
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
  clear() {
    this.user.next(null);
    localStorage.clear();
    sessionStorage.clear();
    this.dialog.closeAll();
    this.router.navigate(['guest/home']);
  }
  changeLang() {
    let lang = this.translate.currentLang;
    lang === 'ja' ? (lang = 'en') : (lang = 'ja');
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
  }
  logout() {
    // this.user.next(null);
    // localStorage.clear();
    // sessionStorage.clear();
    // this.dialog.closeAll();
    // this.router.navigate(['guest/home']);
    this.logoutApi().subscribe({
      next: () => {
        const keepLang = localStorage.getItem('lang') || 'en';
        this.user.next(null);
        localStorage.clear();
        sessionStorage.clear();
        localStorage.setItem('lang', keepLang);
        this.dialog.closeAll();
        this.router.navigate(['guest/home']);
        return;
      },
      error: () => {
        return;
      },
    });
  }
  logoutApi() {
    const url = this.endPoint.createUrl('logout');
    return this.http.post(url, '', { headers: { skip: 'true' } });
  }
  signup(userData) {
    const url = this.endPoint.createUrl('register');
    return this.http.post(url, userData);
  }
  updateProfile(body) {
    const url = this.endPoint.createUrlWithPathVariables(
      `${this.userType}/update/profile`,
      [this.userID]
    );
    return this.http.post(url, body);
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
  editProfile(profileInfo) {
    const url = this.endPoint.createUrl;
  }
  getUserDetails(skip) {
    const url = this.endPoint.createUrl(`${this.userType}/profile`);

    return skip
      ? this.http.get(url, { headers: { skip: 'true' } })
      : this.http.get(url);
  }
  getUserAdminDetails() {
    const url = this.endPoint.createUrl(`system/admin/profile`);
    return this.http.get(url);
  }
  savedUserDetails(userDetails, id) {
    const url = this.endPoint.createUrlWithPathVariables(
      `${this.userType}/update/profile`,
      [id]
    );
    return this.http.post(url, userDetails);
  }
  savedUserAdminDetails(userDetails, id) {
    const url = this.endPoint.createUrl(`systemadmin/update/profile`);
    return this.http.post(url, userDetails);
  }
  deleteSavedArticle(info) {
    const url = this.endPoint.createUrl('toggle-save');
    return this.http.post(url, info, this.skip);
  }
  changePassword(passwordData) {
    const url = this.endPoint.createUrl('change/password');
    return this.http.post(url, passwordData);
  }
}
