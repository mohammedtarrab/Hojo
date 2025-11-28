import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MyArticleService } from 'src/app/modules/Specialist/My Articles/my-articles.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { articleDetail } from 'src/app/modules/Specialist/interface/articleDetail.interface';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { comments } from 'src/app/modules/Specialist/interface/comments.interface';
import { catchError, EMPTY, Subject, Subscription, switchMap, tap } from 'rxjs';
import { ReplayComponent } from 'src/app/shared/dialog/replay/replay.component';
import { FormControl, UntypedFormControl, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { CompanyService } from '../../services/company-service.service';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-company-article-details',
  templateUrl: './company-article-details.component.html',
  styleUrls: ['./company-article-details.component.scss'],
})
export class CompanyArticleDetailsComponent implements OnInit {
  @ViewChild('comment') comment: ElementRef;
  isNearFooter = false;
  newCommentControl: FormControl;
  commentControl: FormControl;
  replayControl: FormControl;
  public article: articleDetail;
  is_author: boolean;
  is_author_comment: boolean;
  like_type = '';
  moreCommentCount: any;
  pendingComment: boolean;
  public articleStatus: { title: string; des: string };
  showMoreComments = false;
  // Create a Subject to hold the API calls
  sub1: Subscription;
  sub2: Subscription;
  sub3: Subscription;
  private likeSubject = new Subject<any>();

  content: SafeHtml;
  comments: comments[];
  editMode: boolean = false;
  constructor(
    public service: MyArticleService,
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer,
    private dialog: DialogService,
    private auth: AuthService,
    private location: Location,
    private scrollService: CompanyService,
    private notify: notifierService,
    private translateChild: TranslateService
  ) {
    this.newCommentControl = new FormControl('');
    this.commentControl = new FormControl('', [Validators.required]);
    this.replayControl = new FormControl('');
  }
  ngOnInit(): void {
    this.sub2 = this.route.paramMap.subscribe((paramMap) => {
      const id = paramMap.get('id');
      if (id) {
        1;
        this.loadArticleDetail(id);
      }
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
    this.sub1 = this.scrollService.footerReached$.subscribe((reached) => {
      this.isNearFooter = reached;
    });
    this.sub3 = this.auth.bookmark$.subscribe((id) => {
      if (id === this.article.id) {
        this.article.is_saved = !this.article.is_saved;
      }
    });
  }

  follow(id) {
    const isFollow = this.article.specialist_details.is_follow;
    this.article.specialist_details.is_follow = !isFollow;
    if (this.article.specialist_details.is_follow)
      this.article.specialist_details.follower_count++;
    else this.article.specialist_details.follower_count--;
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
  replay(comment: comments) {
    if (this.editMode) {
      this.notify.showNotification(
        this.translateChild.instant('user.already-edit-opened'),
        'warning'
      );
      return;
    }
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
              // this.scrollToComment();
              this.comments = res.data;
              // comment.reply.push(res.data);
              comment.reply_count++;
            },
            error: () => {
              this.scrollToComment();
            },
          });
        }
      });
  }
  articleDetail(newId) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.router.navigate(['../', newId], {
      relativeTo: this.route,
    });
  }
  scrollToComment() {
    const elementPosition = this.comment.nativeElement.offsetTop;
    window.scrollTo({ top: elementPosition, behavior: 'smooth' });
  }
  specialistDetail(id: number) {
    this.router.navigate(['company/specialist-details', id]);
  }
  deleteArtilce(id, type?) {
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
  closeEdit(field) {
    field['editMode'] = false;
    this.editMode = false;
  }
  editComment(currentComment) {
    if (this.editMode) {
      this.notify.showNotification(
        this.translateChild.instant('user.already-edit-opened'),
        'warning'
      );
      return;
    }
    currentComment['editMode'] = true;
    this.editMode = true;
    this.commentControl.setValue(currentComment.content);
  }
  updateComment(currentComment) {
    if (this.commentControl.invalid) return;
    currentComment['pendingComment'] = true;
    const data = { id: currentComment.id, content: this.commentControl.value };
    const previousComment = currentComment.content;
    this.service.updateComment(data).subscribe({
      next: (res) => {
        currentComment['pendingComment'] = false;
        this.editMode = false;
        currentComment.content = this.commentControl.value;
        currentComment['editMode'] = false;
        this.commentControl.setValue('');
      },
      error: () => {
        currentComment['pendingComment'] = false;
        currentComment.content = previousComment;
        currentComment['editMode'] = false;
        this.commentControl.setValue('');
      },
    });
  }
  deleteRplay(reply, j) {}
  deleteComment(comment, index) {
    if (this.editMode) {
      this.notify.showNotification(
        this.translateChild.instant('user.already-edit-opened'),
        'warning'
      );
      return;
    }
    this.dialog
      .openDialog(DeleteDialogComponent, {
        size: 'm',
        data: {
          title: 'comment',
        },
      })
      .subscribe((res) => {
        if (res) {
          this.service.deleteComment(comment.id).subscribe((res) => {
            // this.comments.slice(index, 1);
            this.comments = res.data;
            this.article.comments_count--;
            if (this.moreCommentCount !== 0) this.moreCommentCount--;
          });
        } else return;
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
        this.moreCommentCount = res.comments_count - 1;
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
  loadArticleDetail(id: any) {
    this.service.getArticleDetail(id).subscribe((res) => {
      const article: articleDetail = res.data;
      this.handleStatus(article.status);
      this.article = article;
      this.moreCommentCount = article.comments_count - 1;
      if (this.moreCommentCount < 0) this.moreCommentCount = 0;
      this.is_author = article.specialist_details.is_author;
      this.comments = article.comments;
      this.content = this.sanitizer.bypassSecurityTrustHtml(article.content);
    });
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
  leave() {
    this.router.navigate(['company/blogs']);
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
  ngOnDestroy(): void {
    this.sub1.unsubscribe();
    this.sub2.unsubscribe();
    this.sub3.unsubscribe();
  }
}
