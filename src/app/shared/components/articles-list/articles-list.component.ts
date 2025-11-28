import { Dialog } from '@angular/cdk/dialog';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Articles } from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { SpecialistService } from 'src/app/modules/Specialist/Services/specialist.service';
import { DialogService } from '../../services/dialog.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';
import { articleDetail } from 'src/app/modules/Specialist/interface/articleDetail.interface';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-articles-list',
  templateUrl: './articles-list.component.html',
  styleUrls: ['./articles-list.component.scss'],
})
export class ArticlesListComponent implements OnDestroy {
  accessTransition = availableRoutes.layout;
  user_type: any;
  @Input('home') home = true;
  @Input('role') role = '';
  @Input('path') path: string;
  @Input('canEdit') canEdit = true;
  @Input('articles') articles: any[];
  @Input('specialistRole') specilaistRole: boolean = false;
  sub: Subscription;
  sub1: Subscription;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private service: SpecialistService,
    private auth: AuthService,
    private dialog: DialogService
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
      }
    });
  }
  ngOnInit(): void {
    this.sub = this.auth.user.subscribe((res) => {
      if (res) this.user_type = res.user_type.toLowerCase();
      else this.user_type = 'guest';
    });
    this.sub1 = this.auth.bookmark$.subscribe((id) => {
      this.articles.forEach((ele) => {
        if (ele.id === id) {
          ele.is_saved = !ele.is_saved;
        }
      });
    });
  }
  onImageError(event) {
    event.target.src = '../../../../assets/image/back.png';
  }
  detailArticle(id) {
    if (this.role === 'guest') return;
    this.router.navigate([`${this.user_type}/article-details`, id]);
  }
  editArticle(e: Event, id) {
    e.stopPropagation();
    this.router.navigate(['specialist/edit-article', id]);
  }
  deleteArticle(e: Event, id) {
    e.stopPropagation();
    this.dialog
      .openDialog(DeleteDialogComponent, {
        size: 'm',
      })
      .subscribe((res) => {
        if (!!res) {
          this.service.deleteArticle(id).subscribe((res) => {
            this.articles = res.data;
          });
        }
      });
  }
  saveArticle(e, article) {
    e.stopPropagation();
    article.is_saved = !article.is_saved;
    const info = { id: article.id, type: 'article' };
    this.service.saveArticle(info).subscribe();
  }
  showEvents(): boolean {
    return this.role !== 'guest' && this.canEdit;
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
    this.sub1.unsubscribe();
  }
}
