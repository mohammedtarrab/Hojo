import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../auth/services/auth.service';
import {
  Articles,
  Grants,
  GrantsApiResponse,
} from '../../auth/interfaces/auth.interface';
import { windowCount } from 'rxjs';
@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
})
export class HomePageComponent implements OnInit {
  grants: Grants[];
  articles: Articles[];
  accessTranslation = availableRoutes.layout;
  paginationConfig = { current_page: 1, last_page: 1 };
  queryParamGroup = { page: 1 };
  public router = inject(Router);
  private auth = inject(AuthService);
  navigate() {
    this.router.navigate(['guest/grants']);
  }
  ngOnInit(): void {
    this.auth
      .getGrants(this.queryParamGroup)
      .subscribe((res: GrantsApiResponse) => {
        this.grants = res.data;
        this.grants = res.data.slice(0, 3);
        this.grants = this.grants.map((grant) => {
          return {
            ...grant,
            target_area_search: grant.target_area_search
              .split(' / ')
              .slice(0, 4)
              .join(' / '),
          };
        });
        this.auth.getArticles(this.queryParamGroup).subscribe((res) => {
          console.log(res);
          this.articles = res?.data;
          this.articles = res.data.slice(0, 3);
        });
      });
  }
}
