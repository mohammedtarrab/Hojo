import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
export interface GrantsApiResponse {
  meta: { current_page: any; last_page: any };
  message: string;
  count: number;
  data: Grants[]; // This holds the array of grants
}
export interface Grants {
  id: number;
  sub_id: string;
  grant_type: any;
  name: string;
  acceptance_start_date: string;
  acceptance_end_date: string;
  acceptance_start_time: string;
  acceptance_end_time: string;
  subsidy_max_limit: number;
  title: string;
  industry: string;
  target_area_search: string;
  target_number_of_employees: any;
}
export interface Articles {
  id: number;
  title: string;
  topics: [{ id: number; name: string }];
  description: string;
  published_date: string;
  specialist: string;
  specialist_image: string;
  image: string;
}
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  accessTransition = availableRoutes.layout;
  grants: Grants[] = [];
  articles: Articles[] = [];
  links: string[] = [
    'links',
    'specialists',
    'about-us',
    'how-it-works',
    'blog',
    'faq',
    'contact-us',
  ];
  page = 1;
  limit = 9;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private ednPoint: ApiEndpointsService,
    private http: ApiHttpService
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        console.log('Navigation ended:', event.url);
      }
    });
  }
  ngOnInit(): void {
    this.getGrants().subscribe((res: GrantsApiResponse) => {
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
    this.getArticles().subscribe((articles: Articles[]) => {
      this.articles = articles;
      this.articles.forEach((x) => {
        console.log(x.image);
      });
      console.log(this.articles);
    });
  }
  getGrants(): Observable<GrantsApiResponse> {
    const url = this.ednPoint.createUrl('grants/list');
    return this.http.get<GrantsApiResponse>(url);
  }
  getArticles(): Observable<Articles[]> {
    const url = this.ednPoint.createUrlWithQueryParameters(
      'blog/list',
      (qs: QueryStringParameters) => {
        qs.push('limit', this.limit.toString());
        qs.push('page', this.page.toString());
      }
    );

    return this.http.get<GrantsApiResponse>(url).pipe(
      map((res: any) => {
        return res.data;
      })
    );
  }
}
