import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Articles, GrantsApiResponse } from '../interfaces/auth.interface';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  page = 1;
  limit = 9;
  email: string = 'email123@gmail.com';
  constructor(
    private endPoint: ApiEndpointsService,
    private http: ApiHttpService
  ) {}
  getGrants(page: any): any {
    const url = this.endPoint.createUrl(`grants/list?${page}`);
    return this.http.get(url);
  }
  getArticles(): Observable<Articles[]> {
    const url = this.endPoint.createUrlWithQueryParameters(
      'blog/list',
      (qs: QueryStringParameters) => {
        qs.push('limit', this.limit.toString());
        qs.push('page', this.page.toString());
      }
    );
    return this.http.get<GrantsApiResponse>(url).pipe(
      map((res: any) => {
        return res.data;
      })
    );
  }
  resendCode(): Observable<any> {
    const url = this.endPoint.createUrl('resend-activation-code');
    return this.http.post(url);
  }
  vertifyCode(): Observable<any> {
    const url = this.endPoint.createUrl('');
    return this.http.post(url);
  }
  getSpecialists(page): any {
    const url = this.endPoint.createUrl(`dashboard/?page=${page}`);
    return this.http.get(url);
  }
}
