import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { skip } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  url = '';
  constructor(
    private endpoint: ApiEndpointsService,
    private http: ApiHttpService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  getGrantType() {
    this.url = this.endpoint.createUrl('grant/type/list');
    return this.http.get(this.url, { headers: { skip: 'true' } });
  }
  getTopics() {}
  getTags() {}
  publishArticle(articleContent) {
    this.url = this.endpoint.createUrl('article/store');
    return this.http.post(this.url, articleContent);
  }
  goToMyArticle() {
    this.router.navigate(['../my-articles'], { relativeTo: this.route });
  }
  goToArticleDetail(id) {
    this.router.navigate(['../article-detail', id], { relativeTo: this.route });
  }
  getArticleDetail(id) {
    this.url = this.endpoint.createUrlWithPathVariables('blog/show', [id]);
    return this.http.get(this.url);
  }
}
