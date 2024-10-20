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
  noData = false;
  savedArticles: any[];
  savedGrants: any[] = [];
  constructor(
    public service: AuthService,
    public dialogRef: MatDialogRef<DeleteDialogComponent>
  ) {
    this.currentTemplate = this.articlesTemplate;
  }
  ngOnInit(): void {
    this.noData = true;
    this.service.savedPost().subscribe({
      next: (res) => {
        this.noData = false;
        console.log(res);
        this.savedArticles = res.data.articles;
        if (res.data.grants) this.savedGrants = res.data.grants;
        console.log(this.savedArticles);
        console.log(this.savedGrants);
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
}
