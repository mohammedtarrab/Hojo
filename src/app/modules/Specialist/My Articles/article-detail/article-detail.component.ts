import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../articles.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
export interface articleDetail {
  id: any;
  is_saved: any;
  is_liked: any;
  specialist_details: {
    id: any;
    name: string;
    image: string;
    bio: string;
    follower_count: number;
    suggested_articles: {
      id: any;
      title: string;
      description: string;
      image: string;
    }[];
  };
  title: any;
  description: any;
  time_to_read: any;
  content: any;
  status: any;
  published_date: any;
  created_date: any;
  image: any;
  tags: { id: any; name: string }[];
  topics: { id: any; name: string }[];
  likes: any;
  comments_count: any;
  comments: [];
}
@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.scss'],
})
export class ArticleDetailComponent implements OnInit {
  public article: articleDetail;
  content: SafeHtml;
  constructor(
    public service: ArticleService,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) {}
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.service.getArticleDetail(id).subscribe((res) => {
      console.log(res);
      const article: articleDetail = res.data;
      this.article = article;
      this.content = this.sanitizer.bypassSecurityTrustHtml(article.content);
    });
  }
  follow() {}
  like() {}

  get hasTags(): boolean {
    return !!(this.article?.tags && this.article.tags.length > 0);
  }

  get hasTopics(): boolean {
    return !!(this.article?.topics && this.article.topics.length > 0);
  }

  get hasAuthor(): boolean {
    return !!this.article?.specialist_details;
  }

  get suggestedArticles(): any[] {
    return this.article?.specialist_details?.suggested_articles ?? [];
  }
}
