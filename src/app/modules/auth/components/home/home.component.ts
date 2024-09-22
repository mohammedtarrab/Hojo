import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Grants } from '../../interfaces/auth.interface';
import { Articles } from '../../interfaces/auth.interface';
import { GrantsApiResponse } from '../../interfaces/auth.interface';
import { links } from '../../interfaces/auth.interface';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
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
    this.auth.getGrants().subscribe((res: GrantsApiResponse) => {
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
