import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Articles } from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Component({
  selector: 'app-articles-list',
  templateUrl: './articles-list.component.html',
  styleUrls: ['./articles-list.component.scss'],
})
export class ArticlesListComponent {
  @Input('home') home = true;
  accessTransition = availableRoutes.layout;
  @Input('articles') articles: Articles[] = [];

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private auth: AuthService
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        console.log('Navigation ended:', event.url);
      }
    });
  }
  ngOnInit(): void {}
  onImageError(event) {
    event.target.src = '../../../../assets/image/back.png';
  }
  onImageErrors(event) {
    event.target.src = '../../../../assets/image/back.png';
  }
}
