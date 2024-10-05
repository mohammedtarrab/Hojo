import { Component, OnInit } from '@angular/core';
import { MyArticleService } from '../my-articles.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { articleDetail } from '../../interface/articleDetail.interface';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { comments } from '../../interface/comments.interface';
@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.scss'],
})
export class ArticleDetailComponent implements OnInit {
  public article: articleDetail;
  public articleStatus: { title: string; des: string };
  content: SafeHtml;
  comments: comments[];
  constructor(
    public service: MyArticleService,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private dialog: DialogService
  ) {}
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.service.getArticleDetail(id).subscribe((res) => {
      console.log(res);
      const article: articleDetail = res.data;
      this.handleStatus(article.status);
      this.article = article;
      this.comments = article.comments;
      this.content = this.sanitizer.bypassSecurityTrustHtml(article.content);
    });
  }
  follow(id) {
    // const isFollow = this.article.specialist_details.is_follow;
    // this.article.specialist_details.is_follow = !isFollow;
    console.log(id);
    this.service.follow(id).subscribe();
  }
  like(id, type) {
    this.article.is_liked = !this.article.is_liked;
    if (!!this.article.is_liked) this.article.likes++;
    else this.article.likes--;
    const data = { id: id, type: type };
    this.service.like(data).subscribe((res) => {
      console.log(res);
    });
  }
  save(id, type) {
    this.article.is_saved = !this.article.is_saved;
    const data = { id: id, type: type };
    this.service.saved(data).subscribe((res) => {
      console.log(res);
    });
  }
  delete(id, type?) {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        size: 'm',
      })
      .subscribe((accept) => {
        if (accept) {
          this.service.delete(id).subscribe((res) => {
            console.log(res);
            if (!type || type === undefined || type === null)
              this.service.goToMyArticle();
          });
        }
      });
  }
  editReplay(replay) {}
  handleStatus(status: number): void {
    switch (status) {
      case 1:
        this.articleStatus = {
          title: 'Pending article',
          des: 'This article is pending. Please wait for confirmation from the admin.',
        };
        break;
      case 2:
        this.articleStatus = {
          title: 'Published article',
          des: 'This article has been published. You can choose to delete it or archive it.',
        };
        break;
      case 3:
        this.articleStatus = {
          title: 'Deleted article',
          des: 'This article has been deleted.',
        };
        break;
      default:
        this.articleStatus = {
          title: '',
          des: '',
        };
    }
  }
  statusClass(status: number): string {
    switch (status) {
      case 1:
        return 'pending';
      case 2:
        return 'published';
      case 3:
        return 'deleted';
      default:
        return '';
    }
  }
  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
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
