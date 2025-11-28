import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MyArticleService } from 'src/app/modules/Specialist/My Articles/my-articles.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { comments } from 'src/app/modules/Specialist/interface/comments.interface';
import { Location } from '@angular/common';
import { articleDetail } from 'src/app/modules/Specialist/interface/articleDetail.interface';
import { PublishDialogComponent } from '../../../shared/dialogs/publish-dialog/publish-dialog.component';
import { RejectComponent } from '../../../shared/dialogs/reject/reject.component';
import { ActivatedRoute, Router } from '@angular/router';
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
    private dialog: DialogService,
    private router: Router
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
          title: 'pending-article',
          des: `pending-article-msg`,
        };
        break;
      case 2:
        this.articleStatus = {
          title: 'published-article',
          des: 'published-article-msg',
        };
        break;
      case 3:
        this.articleStatus = {
          title: 'deleted-article',
          des: 'deleted-article-msg',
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
      this.article = article;
      this.handleStatus(+article.status);
      this.comments = article.comments;
      this.commentCount = this.comments.length;
      this.moreCommentCount = this.commentCount - 1;
      this.content = this.sanitizer.bypassSecurityTrustHtml(article.content);
      if (this.moreCommentCount < 0) this.moreCommentCount = 0;
    });
  }
  articleDetail(newId) {
    this.contentRef.nativeElement.scrollIntoView({ behavior: 'smooth' });
    this.router.navigate(['../', newId], {
      relativeTo: this.route,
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
          this.router.navigate(['dashboard/articles']);
        }
      });
  }
  statusClass(status: number): string {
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
  specialistDetail(id: number) {
    this.router.navigate(['dashboard/specialists/', id]);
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
