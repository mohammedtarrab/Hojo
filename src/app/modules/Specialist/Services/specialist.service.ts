import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
export class SpecialistService {
  constructor(
    private endpoint: ApiEndpointsService,
    private http: ApiHttpService
  ) {}
  getMyArticles(page: number, filterObject?: any) {
    const url = this.endpoint.createUrlWithQueryParameters(
      'my/articles',
      (qs: QueryStringParameters) => {
        qs.push('page', page);
        if (filterObject) {
          qs.push('filterObject', filterObject);
        }
      }
    );
    return this.http.get(url);
  }
  getTopics() {}
}
