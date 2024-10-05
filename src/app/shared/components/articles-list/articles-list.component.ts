import { Dialog } from '@angular/cdk/dialog';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Articles } from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { SpecialistService } from 'src/app/modules/Specialist/Services/specialist.service';
import { DialogService } from '../../services/dialog.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';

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
  @Input('articles') articles: any[];
  @Input('specialistRole') specilaistRole: boolean = false;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private service: SpecialistService,
    private auth: AuthService,
    private dialog: DialogService
  ) {
    console.log(this.articles);
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        console.log('Navigation ended:', event.url);
      }
    });
  }
  ngOnInit(): void {
    console.log(localStorage);
    const userJSON = localStorage.getItem('user');
    const userData = userJSON ? JSON.parse(userJSON) : null;
    this.user_type = userData.user_type;
  }
  onImageError(event) {
    event.target.src = '../../../../assets/image/back.png';
  }
  detailArticle(id) {
    if (this.role !== 'guest') {
      if (this.user_type) {
        this.router.navigate(['../article-detail', id], {
          relativeTo: this.route,
        });
      } else return;
    }
  }
  editArticle(e: Event, id) {
    e.stopPropagation();
    this.router.navigate(['../edit-article', id], { relativeTo: this.route });
  }
  deleteArticle(e: Event, id) {
    e.stopPropagation();
    this.dialog
      .openDialog(DeleteDialogComponent, {
        size: 'm',
      })
      .subscribe((res) => {
        console.log(res);
        console.log(id);
        if (!!res) {
          this.service.deleteArticle(id).subscribe((res) => {
            console.log(res);
            this.articles = res.data;
          });
        }
      });
  }
  showEvents(): boolean {
    return this.role !== 'guest';
  }
}
