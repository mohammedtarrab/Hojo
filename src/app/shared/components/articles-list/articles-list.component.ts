import { Dialog } from '@angular/cdk/dialog';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Articles } from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { SpecialistService } from 'src/app/modules/Specialist/Services/specialist.service';
import { DialogService } from '../../services/dialog.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';
import { articleDetail } from 'src/app/modules/Specialist/interface/articleDetail.interface';

@Component({
  selector: 'app-articles-list',
  templateUrl: './articles-list.component.html',
  styleUrls: ['./articles-list.component.scss'],
})
export class ArticlesListComponent {
  accessTransition = availableRoutes.layout;
  user_type: any;
  @Input('home') home = true;
  @Input('role') role = '';
  @Input('path') path: string;
  @Input('canEdit') canEdit = true;
  @Input('articles') articles: any[];
  @Input('specialistRole') specilaistRole: boolean = false;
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
    const userJSON = localStorage?.getItem('user');
    const userData = userJSON ? JSON.parse(userJSON) : null;
    this.user_type = userData?.user_type ? userData.user_type : 'guest';
    console.log(this.route.snapshot.url);
    console.log(this.route.snapshot);
  }
  onImageError(event) {
    event.target.src = '../../../../assets/image/back.png';
  }
  detailArticle(id) {
    console.log(this.path);
    if (this.role === 'guest') return;
    this.router.navigate([`${this.path}/article-details`, id]);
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
}
