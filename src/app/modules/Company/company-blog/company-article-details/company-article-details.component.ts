import {
  Component,
  ElementRef,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MyArticleService } from 'src/app/modules/Specialist/My Articles/my-articles.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { articleDetail } from 'src/app/modules/Specialist/interface/articleDetail.interface';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import {
  comments,
  replay,
} from 'src/app/modules/Specialist/interface/comments.interface';
import { catchError, EMPTY, of, Subject, switchMap, tap } from 'rxjs';
import { ReplayComponent } from 'src/app/shared/dialog/replay/replay.component';
import { FormControl, UntypedFormControl } from '@angular/forms';
@Component({
  selector: 'app-company-article-details',
  templateUrl: './company-article-details.component.html',
  styleUrls: ['./company-article-details.component.scss'],
})
export class CompanyArticleDetailsComponent implements OnInit {
  @ViewChild('comment') comment: ElementRef;
  commentControl: FormControl;
  public article: articleDetail;
  replayControl: UntypedFormControl;
  is_author: boolean;
  is_author_comment: boolean;
  like_type = '';
  pendingComment: boolean;
  public articleStatus: { title: string; des: string };
  showMoreComments = false;
  // Create a Subject to hold the API calls
  private likeSubject = new Subject<any>();

  content: SafeHtml;
  comments: comments[];
  constructor(
    public service: MyArticleService,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private dialog: DialogService
  ) {
    this.commentControl = new FormControl('');
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.service.getArticleDetail(id).subscribe((res) => {
      const article: articleDetail = res.data;
      this.handleStatus(article.status);
      this.article = article;
      this.is_author = res.is_author;
      this.comments = article.comments;
      this.content = this.sanitizer.bypassSecurityTrustHtml(article.content);
    });
    this.likeSubject
      .pipe(
        switchMap((object) => {
          console.log(object.is_liked);
          object.is_liked = !object.is_liked;
          if (object.is_liked) object.likes++;
          else object.likes--;

          const data = { id: object.id, type: this.like_type };
          console.log(object);
          return this.service.like(data).pipe(
            tap(() => {}),
            catchError((error) => {
              return EMPTY;
            })
          );
        })
      )
      .subscribe();
    this.replayControl = new UntypedFormControl('');
  }
  follow(id) {
    const isFollow = this.article.specialist_details.is_follow;
    this.article.specialist_details.is_follow = !isFollow;
    this.service.follow(id).subscribe((res) => {});
  }
  like(object, type: string) {
    this.like_type = type;
    this.likeSubject.next(object);
  }

  save(id, type) {
    this.article.is_saved = !this.article.is_saved;
    const data = { id: id, type: type };
    this.service.saved(data).subscribe((res) => {});
  }
  replay(comment?) {
    this.replayControl.setValue('');
    this.dialog
      .openDialog(ReplayComponent, {
        size: 'l',
        data: { comment: comment, replay: this.replayControl },
      })
      .subscribe((res) => {
        if (res) {
          // window.scrollTo({ top: 0, behavior: 'smooth' });

          const data = {
            article_id: comment.id,
            content: this.replayControl.value,
          };
          this.service.replayComment(data).subscribe({
            next: (res) => {
              this.scrollToComment();
              console.log(res);
              this.comments = res.data;
            },
            error: () => {
              this.scrollToComment();
            },
          });
        }
      });
  }

  scrollToComment() {
    // Get the element's position and scroll to it
    const elementPosition = this.comment.nativeElement.offsetTop;
    window.scrollTo({ top: elementPosition, behavior: 'smooth' });
  }

  delete(id, type?) {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        size: 'm',
      })
      .subscribe((accept) => {
        if (accept) {
          this.service.delete(id).subscribe((res) => {
            if (!type || type === undefined || type === null)
              this.service.goToMyArticle();
          });
        }
      });
  }
  editReplay(replay) {}
  deleteComment(commentId, index) {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        size: 'm',
      })
      .subscribe((res) => {
        if (res) {
          this.service.deleteComment(commentId).subscribe((res) => {
            // this.comments.slice(index);
            this.comments = res.comments;
            this.article.comments_count = res.comments_count;
          });
        } else return;
      });
  }
  sendComment(articleId) {
    if (this.commentControl.value.length === 0) return;
    this.pendingComment = true;
    const body = { article_id: articleId, content: this.commentControl.value };
    this.commentControl.disable();
    console.log(this.comments);
    this.service.sendCommit(body).subscribe({
      next: (res) => {
        this.commentControl.enable();
        this.pendingComment = false;
        console.log(res);
        this.commentControl.reset();
        this.article.comments = res.data;
        this.comments.push(res.data);
        console.log(this.article.comments);
        this.article.comments_count = res.comments_count;
      },
      error: () => {
        this.commentControl.enable();
        this.pendingComment = false;
      },
    });
  }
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
