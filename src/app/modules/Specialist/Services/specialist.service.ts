import { Injectable } from '@angular/core';
import { FormControl, UntypedFormControl } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
export class SpecialistService {
  skip = { headers: { skip: 'true' } };
  grant_typeControl: UntypedFormControl = new UntypedFormControl('');
  query: number;
  first: number = 0;
  private _grant: string = '';

  // followSubject = new Subject<{ id: any }>();
  url = '';
  constructor(
    private endpoint: ApiEndpointsService,
    private http: ApiHttpService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.first = 0;
  }

  getMyArticles(page: any, filterData?: any) {
    const url = this.endpoint.createUrlWithQueryParameters(
      'my/articles',
      (qs: QueryStringParameters) => {
        qs.push('page', page);
        if (filterData) {
          for (const key in filterData) {
            if (filterData[key] && key !== 'order') {
              qs.push(`filter[${key}]`, filterData[key]);
            }
            if (key === 'order') qs.push(key, filterData[key]);
          }
        }
      }
    );
    return this.http.get(url);
  }
  getTopics() {
    this.url = this.endpoint.createUrl('blog/topics');
    return this.http.get(this.url, this.skip);
  }
  getSpecialists() {
    this.url = this.endpoint.createUrl('specialists');
    return this.http.get(this.url, this.skip);
  }
  deleteArticle(id) {
    const url = this.endpoint.createUrlWithPathVariables('article/delete', [
      id,
    ]);
    return this.http.delete(url);
  }
  saveArticle(info) {
    this.url = this.endpoint.createUrl('toggle-save');
    return this.http.post(this.url, info, this.skip);
  }
  grantType() {
    const url = this.endpoint.createUrl('grant/types/list');
    return this.http.get(url, this.skip);
  }
  getSpecialist(current_page, filter?, clear?: boolean) {
    let url = this.endpoint.createUrlWithQueryParameters(
      `specialists/list`,
      (qs: QueryStringParameters) => {
        if (filter) {
          for (let key in filter) {
            this._grant = key === 'grant_type' ? filter[key] : '';
            if (filter[key] && key !== 'page') {
              qs.push(`filter[${key}]`, filter[key]);
            }
          }
        }
        if (
          (this._grant.length === 0 ||
            this._grant === null ||
            this._grant === undefined ||
            !this._grant) &&
          this.first === 0
        ) {
          this.first++;
          this.clearQueryParams();
        }

        qs.push('page', current_page);
      }
    );
    return this.http.get(url);
  }
  clearQueryParams(): void {
    this.grant_typeControl.setValue('');
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {}, // Set an empty queryParams object to clear all query params
      queryParamsHandling: '', // This will remove all query parameters
    });
  }
  getSpecialistDetail(id) {
    this.url = this.endpoint.createUrlWithPathVariables('specialists/details', [
      id,
    ]);
    return this.http.get(this.url);
  }
  getUserDetail(id) {
    this.url = this.endpoint.createUrlWithPathVariables('user/details', [
      id,
    ]);
    return this.http.get(this.url);
  }
  getCompanyProfile() {
    const url = this.endpoint.createUrl(`company/profile`);
    return this.http.get(url);
  }
  like(data) {
    this.url = this.endpoint.createUrl('blog/toggle-like');
    return this.http.post(this.url, data, this.skip);
  }
  follow(id) {
    this.url = this.endpoint.createUrlWithPathVariables('follow-toggle', [id]);
    return this.http.post(this.url, '', this.skip);
  }
  footerReached$ = new BehaviorSubject<boolean>(false);

  setFooterReached(value: boolean) {
    console.log(value);
    this.footerReached$.next(value);
  }
}
