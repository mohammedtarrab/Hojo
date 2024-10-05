import { Component, OnInit } from '@angular/core';
import { MyArticleService } from '../my-articles.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { articleDetail } from '../../interface/articleDetail.interface';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { comments, replay } from '../../interface/comments.interface';
import { catchError, EMPTY, of, Subject, switchMap, tap } from 'rxjs';
import { ReplayComponent } from 'src/app/shared/dialog/replay/replay.component';
import { UntypedFormControl } from '@angular/forms';
@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.scss'],
})
export class ArticleDetailComponent implements OnInit {
  public article: articleDetail;
  replayControl: UntypedFormControl;
  public articleStatus: { title: string; des: string };
  showMoreComments = false;
  // Create a Subject to hold the API calls
  private likeSubject = new Subject<{
    id: string;
    type: string;
    comment?: any;
  }>();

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
    this.likeSubject
      .pipe(
        switchMap(({ id, type, comment }) => {
          const data = { id: id, type: type };

          // Store previous state to revert in case of failure
          const previousState = {
            article: this.article.is_liked,
            comment: comment ? comment.is_liked : null,
          };

          // Optimistically update the like state
          if (type === 'article') {
            this.article.is_liked = !this.article.is_liked;
            this.article.likes += this.article.is_liked ? 1 : -1;
          } else if (comment) {
            comment.is_liked = !comment.is_liked;
            comment.likes += comment.is_liked ? 1 : -1;
          }

          // Make the API call and return the observable
          return this.service.like(data).pipe(
            tap(() => {
              // Successfully liked/unliked, do nothing here
            }),
            catchError((error) => {
              // Restore previous state in case of error
              if (type === 'article') {
                this.article.is_liked = previousState.article;
                this.article.likes += previousState.article ? -1 : 1; // Reverse the like change
              } else if (comment) {
                comment.is_liked = previousState.comment;
                comment.likes += previousState.comment ? -1 : 1; // Reverse the like change
              }
              // Log the error (optional)
              console.error('Like request failed:', error);
              // Return an empty observable to complete the stream
              return EMPTY;
            })
          );
        })
      )
      .subscribe();
    this.replayControl = new UntypedFormControl('');
  }
  follow(id) {
    console.log('hi');
    const isFollow = this.article.specialist_details.is_follow;
    this.article.specialist_details.is_follow = !isFollow;
    this.service.follow(id).subscribe((res) => {
      console.log(res);
    });
  }
  like(id, type, comment?: any) {
    this.likeSubject.next({ id, type, comment });
  }

  save(id, type) {
    this.article.is_saved = !this.article.is_saved;
    const data = { id: id, type: type };
    this.service.saved(data).subscribe((res) => {
      console.log(res);
    });
  }
  replay(comment?) {
    this.dialog
      .openDialog(ReplayComponent, {
        size: 'l',
        data: { comment: comment, replay: this.replayControl },
      })
      .subscribe((res) => {
        if (res) {
          const data = { article_id: this.replayControl.value, id: comment.id };
          this.service.replayComment(data).subscribe((res) => {
            console.log(res);
          });
        }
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
