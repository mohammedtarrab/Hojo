import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import {
  Articles,
  Grants,
  GrantsApiResponse,
  links,
} from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Component({
  selector: 'app-articles-list',
  templateUrl: './articles-list.component.html',
  styleUrls: ['./articles-list.component.scss'],
})
export class ArticlesListComponent {
  @Input('home') home = true;
  accessTransition = availableRoutes.layout;
  grants: Grants[] = [];
  articles: Articles[] = [];
  links = links;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private ednPoint: ApiEndpointsService,
    private http: ApiHttpService,
    private auth: AuthService
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        console.log('Navigation ended:', event.url);
      }
    });
  }
  ngOnInit(): void {
    this.auth.getGrants(1).subscribe((res: GrantsApiResponse) => {
      this.grants = res.data.slice(0, 3);
      this.grants = this.grants.map((grant) => {
        return {
          ...grant,
          target_area_search: grant.target_area_search
            .split(' / ')
            .slice(0, 3)
            .join(' / '),
        };
      });
    });
    this.auth.getArticles().subscribe((articles: Articles[]) => {
      this.articles = articles;
      this.articles.forEach((x) => {});
    });
  }
}
