import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  url: string = '';
  skip = { headers: { skip: 'true' } };
  constructor(
    private endpoint: ApiEndpointsService,
    private http: ApiHttpService
  ) {}
  getCompaniesList(page: number, filterObject?: any) {
    this.url = this.endpoint.createUrlWithQueryParameters(
      'company/users',
      (qs) => {
        for (let obj in filterObject) {
          if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
        }
        qs.push('page', 1);
        qs.push('limit', 9);
      }
    );
    return this.http.get(this.url);
  }
  getSpecialistList(page: number, filterObject?: any) {
    this.url = this.endpoint.createUrlWithQueryParameters(
      'dashboard/specialists',
      (qs) => {
        for (let obj in filterObject) {
          if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
        }
        qs.push('page', 1);
      }
    );
    return this.http.get(this.url);
  }
  getGrantList(page: number, filterObject?: any) {
    this.url = this.endpoint.createUrlWithQueryParameters(
      'unpublished/grants',
      (qs) => {
        for (let obj in filterObject) {
          if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
        }
        qs.push('page', 1);
      }
    );
    return this.http.get(this.url);
  }

  filterTableFields(
    formValue: {},
    action: string,
    page: number = 1,
    year?,
    month?
  ) {
    var num = 0;
    const url = this.endpoint.createUrlWithQueryParameters(
      action,
      (qs: QueryStringParameters) => {
        for (let key in formValue) {
          if (formValue[key]) {
            qs.push(`[${key}]`, `${formValue[key]}`);
            num++;
          }
        }

        qs.push('page', page);
        if (year) qs.push('year', year);
        if (year && month) qs.push('month', month);
      }
    );

    if (num === 0) return this.http.get(url);
    else return this.http.get(url.split('[').join('filter['));
  }
  getArticles(page: number, filterObject?: any) {
    this.url = this.endpoint.createUrlWithQueryParameters(
      'request/list',
      (qs) => {
        for (let obj in filterObject) {
          if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
        }
        qs.push('page', 1);
      }
    );
    return this.http.get(this.url);
  }
  acceptUser(id) {
    this.url = this.endpoint.createUrlWithPathVariables('accept/user/request', [
      id,
    ]);
    return this.http.post(this.url);
  }
  rejectUser(id) {
    this.url = this.endpoint.createUrlWithPathVariables('reject/user/request', [
      id,
    ]);
    return this.http.post(this.url);
  }
  getSpecialist() {
    this.url = this.endpoint.createUrl('specialists');
    return this.http.get(this.url, this.skip);
  }
  getTags() {
    this.url = this.endpoint.createUrl('blog/tags');
    return this.http.get(this.url, this.skip);
  }
}
