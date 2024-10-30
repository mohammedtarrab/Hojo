import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Observable } from 'tinymce';

@Injectable({
  providedIn: 'root',
})
export class SpecialistService {
  skip = { headers: { skip: 'true' } };
  // followSubject = new Subject<{ id: any }>();
  url = '';
  constructor(
    private endpoint: ApiEndpointsService,
    private http: ApiHttpService
  ) {}
  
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
  getSpecialist(current_page, filter?) {
    let url = this.endpoint.createUrlWithQueryParameters(
      `specialists/list`,
      (qs: QueryStringParameters) => {
        if (filter) {
          for (let key in filter) {
            if (filter[key]) {
              qs.push(`filter[${key}]`, filter[key]);
            }
          }
        }
        qs.push('page', current_page);
      }
    );
    return this.http.get(url);
  }
  getSpecialistDetail(id) {
    this.url = this.endpoint.createUrlWithPathVariables('specialists/details', [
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
