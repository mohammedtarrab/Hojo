import {
  Component,
  inject,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-saved-article',
  templateUrl: './saved-article.component.html',
  styleUrls: ['./saved-article.component.scss'],
})
export class SavedArticleComponent implements OnInit {
  @ViewChild('articlesTemplate', { static: true })
  articlesTemplate!: TemplateRef<any>;
  @ViewChild('grantsTemplate', { static: true })
  grantsTemplate!: TemplateRef<any>;
  currentTemplate: TemplateRef<any>;

  isArticlesTab: boolean = true; // Initialize to true, since Articles tab is selected first
  noData: boolean;
  savedArticles: any[];
  savedGrants: any[] = [];
  savedGrantsLoad: boolean = false;
  constructor(
    public service: AuthService,
    public dialogRef: MatDialogRef<DeleteDialogComponent>,
    private router: Router
  ) {
    this.currentTemplate = this.articlesTemplate;
  }
  ngOnInit(): void {
    console.log(this.savedGrants);
    this.noData = true;
    this.savedGrantsLoad = this.service.userType === 'company' ? true : false;
    this.service.savedPost().subscribe({
      next: (res) => {
        this.noData = false;
        this.savedArticles = res.data.articles;
        if (res.data.grants) {
          this.savedGrants = res.data.grants;
        }
      },
      error: () => {
        this.savedArticles = [];
        this.noData = true;
        this.dialogRef.close();
      },
    });
  }
  deleteArticle(id, i, type) {
    const info = { id: id, type: type };
    this.service.bookmark$.next(id)
    if (type === 'article') {
      this.savedArticles.splice(i, 1);
      this.service.deleteSavedArticle(info).subscribe();
    } else {
      this.savedGrants.splice(i, 1);
      this.service.deleteSavedArticle(info).subscribe();
    }
  }
  onTabChange(event: any) {
    if (event.index === 0) {
      this.isArticlesTab = true; // Show articles
    } else if (event.index === 1) {
      this.isArticlesTab = false; // Show grants
    }
  }
  goToDetails(id, type) {
    if (type === 0) {
      this.router.navigate([`${this.service.userType}/article-details/${id}`]);
    } else {
      this.router.navigate([`${this.service.userType}/grant/details/${id}`]);
    }
    this.dialogRef.close();
  }
}
