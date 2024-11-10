import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  home: boolean;
  showFooter = new BehaviorSubject<boolean>(true);
  showFooterForce: boolean;
  constructor(
    private endPoint: ApiEndpointsService,
    private http: ApiHttpService,
    private router: Router
  ) {}
  //
  //

  // Create query parameters object to hold the filters and page

  getSpecialist(params: any) {
    let url = this.endPoint.createUrl(`specialists/list`);
    const queryParams: any = {};

    // Add the 'page' parameter separately
    queryParams['page'] = params.page;
    // Loop through the params object to add filters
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
    return this.http.get(url, { params: queryParams });
  }
  filterTableFields(formValue: {}, action: string, page: number = 1) {
    var num = 0;
    const url = this.endPoint.createUrlWithQueryParameters(
      action,
      (qs: QueryStringParameters) => {
        for (let key in formValue) {
          if (formValue[key]) {
            qs.push(`[${key}]`, `${formValue[key]}`);
            num++;
          }
        }

        qs.push('page', page);
      }
    );

    if (num === 0) return this.http.get(url);
    else return this.http.get(url.split('[').join('filter['));
  }
  getGrantDetails(id) {
    const url = this.endPoint.createUrlWithPathVariables('grants/detail', [id]);
    return this.http.get(url);
  }
  
  getGrantDetailsAdmin(id) {
    const url = this.endPoint.createUrlWithPathVariables('show/grant', [id]);
    return this.http.get(url);
  }
  getGrantType() {
    const url = this.endPoint.createUrl('grant/types/list');
    return this.http.get(url, { headers: { skip: 'true' } });
  }
  footerReached$ = new BehaviorSubject<boolean>(false);

  setFooterReached(value: boolean) {
    this.footerReached$.next(value);
  }
}
