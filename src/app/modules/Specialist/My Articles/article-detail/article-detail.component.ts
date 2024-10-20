import {
  Component,
  ElementRef,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MyArticleService } from '../my-articles.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { articleDetail } from '../../interface/articleDetail.interface';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { comments, replay } from '../../interface/comments.interface';
import { catchError, EMPTY, of, Subject, switchMap, tap } from 'rxjs';
import { ReplayComponent } from 'src/app/shared/dialog/replay/replay.component';

import { FormControl, UntypedFormControl } from '@angular/forms';
@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.scss'],
})
export class ArticleDetailComponent implements OnInit {
  @ViewChild('comment') comment: ElementRef;
  newCommentControl: FormControl;
  commentControl: FormControl;

  public article: articleDetail;
  replayControl: UntypedFormControl;
  is_author: boolean;
  is_author_comment: boolean;
  like_type = '';
  comment_count: number;
  pendingComment: boolean;
  public articleStatus: { title: string; des: string };
  showMoreComments = false;
  // Create a Subject to hold the API calls
  private likeSubject = new Subject<any>();

  content: SafeHtml;
  comments: comments[];
  editCommentMode: boolean = false;
  constructor(
    public service: MyArticleService,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private dialog: DialogService
  ) {
    this.newCommentControl = new FormControl('');
    this.commentControl = new FormControl('');
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.service.getArticleDetail(id).subscribe((res) => {
      const article: articleDetail = res.data;
      this.handleStatus(article.status);
      this.comment_count = article.comments_count - 1;
      if (this.comment_count < 0) this.comment_count = 0;
      this.article = article;
      this.is_author = res.is_author;
      this.comments = article.comments;
      this.content = this.sanitizer.bypassSecurityTrustHtml(article.content);
    });
    this.likeSubject
      .pipe(
        switchMap((object) => {
          object.is_liked = !object.is_liked;
          if (object.is_liked) object.likes++;
          else object.likes--;

          const data = { id: object.id, type: this.like_type };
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

  editComment(currentComment) {
    currentComment['editMode'] = true;
    this.commentControl.setValue(currentComment.content);
  }
  updateComment(currentComment) {
    currentComment['pendingComment'] = true;
    const data = { id: currentComment.id, content: this.commentControl.value };
    const previousComment = currentComment.content;
    this.service.updateComment(data).subscribe({
      next: (res) => {
        currentComment['pendingComment'] = true;
        console.log(res);
        currentComment.content = this.commentControl.value;
        currentComment['editMode'] = false;
        this.commentControl.setValue('');
      },
      error: () => {
        currentComment['pendingComment'] = true;
        currentComment.content = previousComment;
        currentComment['editMode'] = false;
        this.commentControl.setValue('');
      },
    });
  }
  sendComment(articleId) {
    if (this.newCommentControl.value.length === 0) return;
    this.pendingComment = true;
    const body = {
      article_id: articleId,
      content: this.newCommentControl.value,
    };
    this.newCommentControl.disable();
    this.service.sendCommit(body).subscribe({
      next: (res) => {
        this.newCommentControl.enable();
        this.pendingComment = false;
        this.newCommentControl.reset();
        this.article.comments = res.data;
        this.comments.push(res.data);
        this.article.comments_count = res.comments_count;
      },
      error: () => {
        this.newCommentControl.enable();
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
  get commentCount() {
    let comment_count: any;
    comment_count = this.article.comments_count;
    comment_count--;
    if (comment_count < 0) this.comment_count = 0;
    return comment_count;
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
