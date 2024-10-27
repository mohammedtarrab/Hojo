import { Injectable } from '@angular/core';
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
    this.url = this.endpoint.createUrlWithQueryParameters('company/users', (qs) => {
      for (let obj in filterObject) {
        if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
      }
      qs.push('page', page);
      qs.push('limit', 9);
    });
    return this.http.get(this.url);
  }
}
