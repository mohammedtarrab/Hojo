import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { skip } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
export class MyArticleService {
  url = '';
  skip = { headers: { skip: 'true' } };
  constructor(
    private endpoint: ApiEndpointsService,
    private http: ApiHttpService,
    public router: Router,
    private route: ActivatedRoute
  ) {}
  getGrantType() {
    this.url = this.endpoint.createUrl('grant/types/list');
    return this.http.get(this.url, { headers: { skip: 'true' } });
  }
  getTopics() {
    this.url = this.endpoint.createUrl('blog/topics');
    return this.http.get(this.url, this.skip);
  }
  getTags() {
    this.url = this.endpoint.createUrl('blog/tags');
    return this.http.get(this.url, this.skip);
  }
  publishArticle(articleContent) {
    this.url = this.endpoint.createUrl('article/store');
    return this.http.post(this.url, articleContent);
  }
  goToMyArticle() {
    this.router.navigate([`specialist/my-articles`]);
  }
  goToArticleDetail(id) {
    this.router.navigate([`specialist/edit-article`, id]);
  }
  getArticleDetail(id) {
    this.url = this.endpoint.createUrlWithPathVariables('blog/show', [id]);
    return this.http.get(this.url);
  }
  getArticleDetailAdmin(id) {
    this.url = this.endpoint.createUrlWithPathVariables('article/details', [id]);
    return this.http.get(this.url);
  }
  updateArticleDetail(id, updateArticle) {
    this.url = this.endpoint.createUrlWithPathVariables('article/update', [id]);
    return this.http.put(this.url, updateArticle);
  }
  like(data) {
    this.url = this.endpoint.createUrl('blog/toggle-like');
    return this.http.post(this.url, data, this.skip);
  }
  saved(info) {
    this.url = this.endpoint.createUrl('toggle-save');
    return this.http.post(this.url, info, this.skip);
  }
  follow(id) {
    this.url = this.endpoint.createUrlWithPathVariables('follow-toggle', [id]);
    return this.http.post(this.url, '', this.skip);
  }
  delete(id) {
    this.url = this.endpoint.createUrlWithPathVariables('article/delete', [id]);
    return this.http.delete(this.url);
  }
  replayComment(body: { article_id: any; content: any }) {
    const content = { content: body.content };
    this.url = this.endpoint.createUrlWithPathVariables('blog/comment/reply', [
      body.article_id,
    ]);
    return this.http.post(this.url, content);
  }
  sendCommit(body) {
    this.url = this.endpoint.createUrl('blog/comment/add');
    return this.http.post(this.url, body, this.skip);
  }
  deleteComment(commentId) {
    this.url = this.endpoint.createUrlWithPathVariables('blog/comment/delete', [
      commentId,
    ]);
    return this.http.delete(this.url);
  }
  updateComment(data) {
    const content = { content: data.content };
    this.url = this.endpoint.createUrlWithPathVariables('blog/comment/update', [
      data.id,
    ]);
    return this.http.put(this.url, content, this.skip);
  }
}
