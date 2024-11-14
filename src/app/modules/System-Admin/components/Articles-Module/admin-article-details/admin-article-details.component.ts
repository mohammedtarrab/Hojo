import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MyArticleService } from 'src/app/modules/Specialist/My Articles/my-articles.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { comments } from 'src/app/modules/Specialist/interface/comments.interface';
import { catchError, EMPTY, Subject, Subscription, switchMap, tap } from 'rxjs';
import { ReplayComponent } from 'src/app/shared/dialog/replay/replay.component';
import { FormControl, UntypedFormControl, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { CompanyService } from 'src/app/modules/Company/services/company-service.service';
import { articleDetail } from 'src/app/modules/Specialist/interface/articleDetail.interface';
import { Dialog } from '@angular/cdk/dialog';
import { PublishDialogComponent } from '../../../shared/dialogs/publish-dialog/publish-dialog.component';
import { RejectComponent } from '../../../shared/dialogs/reject/reject.component';
@Component({
  selector: 'app-admin-article-details',
  templateUrl: './admin-article-details.component.html',
  styleUrls: [
    './../../../../Specialist/My Articles/article-detail/article-detail.component.scss',
  ],
})
export class AdminArticleDetailsComponent implements OnInit {
  @ViewChild('contentRef') contentRef!: ElementRef;
  public article: articleDetail;
  moreCommentCount: any;
  commentCount: any;
  pendingComment: boolean;
  public articleStatus: { title: string; des: string };
  showMoreComments = false;
  // Create a Subject to hold the API calls
  content: SafeHtml;
  comments: comments[];
  editMode: boolean = false;
  id: string | null;
  constructor(
    public service: MyArticleService,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private location: Location,
    private dialog: DialogService
  ) {}
  ngOnInit(): void {
    this.route.paramMap.subscribe((paramMap) => {
      const id = paramMap.get('id');
      this.id = id;
      if (id) {
        this.loadArticleDetail(id);
      }
    });
  }

  handleStatus(status: number): void {
    switch (status) {
      case 1:
        this.articleStatus = {
          title: 'Pending article',
          des: `This article has been requested by "${this.article.specialist_details.name}" to be shared on the platform.`,
        };
        break;
      case 2:
        this.articleStatus = {
          title: 'Published article',
          des: 'This article has been published.',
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
    this.service.getArticleDetailAdmin(id).subscribe((res) => {
      const article: articleDetail = res.data;
      const x = this.statusClass(+article.status);
      console.log(x);
      this.article = article;
      this.handleStatus(+article.status);
      this.comments = article.comments;
      this.commentCount = this.comments.length;
      this.moreCommentCount = this.commentCount - 1;
      this.content = this.sanitizer.bypassSecurityTrustHtml(article.content);
      if (this.moreCommentCount < 0) this.moreCommentCount = 0;
    });
  }
  publish() {
    this.dialog
      .openDialog(PublishDialogComponent, {
        size: 'm',
        data: {
          id: this.id,
        },
      })
      .subscribe((res) => {
        if (res) {
          const status = 2;
          this.article.status = 2;
          this.handleStatus(status);
        }
      });
  }
  reject() {
    this.dialog
      .openDialog(RejectComponent, {
        size: 'm',
        data: {
          id: this.id,
          email: 'article',
        },
      })
      .subscribe((res) => {
        if (res) {
          this.location.back();
        }
      });
  }
  statusClass(status: number): string {
    console.log(status);
    console.log(typeof status);
    switch (status) {
      case 0:
        return 'pending';
      case 1:
        return 'published';
      default:
        return '';
    }
  }
  scrollToTop(): void {
    this.contentRef.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }
  leave() {
    this.location.back();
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
