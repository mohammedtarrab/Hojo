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
  getMyArticles(page: any, filterData?: any) {
    console.log(page);
    const url = this.endpoint.createUrlWithQueryParameters(
      'my/articles',
      (qs: QueryStringParameters) => {
        qs.push('page', page);
        if (filterData) {
          qs.push('filterObject', filterData);
        }
      }
    );
    return this.http.get(url);
  }
  getTopics() {}
  deleteArticle(id) {
    const url = this.endpoint.createUrlWithPathVariables('article/delete', [
      id,
    ]);
    return this.http.delete(url);
  }
}
