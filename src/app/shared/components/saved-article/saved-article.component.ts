import { Component, inject, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-saved-article',
  templateUrl: './saved-article.component.html',
  styleUrls: ['./saved-article.component.scss'],
})
export class SavedArticleComponent implements OnInit {
  noData = false;
  savedArticles: any[];
  articles = [
    {
      title: 'Navigating Government Grants',
      author: 'Olivia Rhye',
      image: '../../../../assets/image/footer.png',
      bookmarked: true,
    },
    {
      title: 'Understanding Startup Funding',
      author: 'John Doe',
      image: '../../../../assets/image/footer.png',
      bookmarked: true,
    },
    {
      title: 'Marketing Strategies for 2024',
      author: 'Jane Smith',
      image: '../../../../assets/image/footer.png',
      bookmarked: false,
    },
    {
      title: 'Latest Trends in Tech Industry',
      author: 'Michael Blake',
      image: '../',
      bookmarked: true,
    },
    {
      title: 'Remote Work Best Practices',
      author: 'Susan Lee',
      image: '../../../../assets/image/footer.png',
      bookmarked: false,
    },
  ];
  constructor(
    private service: AuthService,
    public dialogRef: MatDialogRef<DeleteDialogComponent>
  ) {}
  ngOnInit(): void {
    this.noData = true;
    this.service.savedPost().subscribe({
      next: (res) => {
        this.noData = false;
        console.log(res);
        this.savedArticles = res.data;
      },
      error: () => {
        this.savedArticles = [];
        this.noData = true;
        this.dialogRef.close();
      },
    });
  }
}
