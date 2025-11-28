import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Grants } from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { SpecialistService } from 'src/app/modules/Specialist/Services/specialist.service';
@Component({
  selector: 'app-grants-list',
  templateUrl: './grants-list.component.html',
  styleUrls: ['./grants-list.component.scss'],
})
export class GrantsListComponent implements OnInit, OnDestroy {
  @Input('grants') grants: Grants[] = [];
  @Input('guestRole') guestRole: boolean = false;
  @Input('homePage') homePage: boolean = false;
  @Input('accessTranslation') accessTranslation: string;
  @Input('click') click: boolean = false;
  sub: Subscription;
  page = 1;
  constructor(
    private auth: AuthService,
    private router: Router,
    private service: SpecialistService
  ) {}
  ngOnInit(): void {
    this.sub = this.auth.bookmark$.subscribe((id) => {
      this.grants.forEach((ele) => {
        if (ele.id === id) {
          ele.is_saved = !ele.is_saved;
        }
      });
    });
    // this.auth.getGrants(this.page).subscribe((res: GrantsApiResponse) => {
    //   this.grants = res.data.slice(0, 3);
    //   this.grants = this.grants.map((grant) => {
    //     return {
    //       ...grant,
    //       target_area_search: grant.target_area_search
    //         .split(' / ')
    //         .slice(0, 3)
    //         .join(' / '),
    //     };
    //   });
    // });
  }
  grantDetails(id) {
    if (!this.click) return;
    this.router.navigate(['company/grant/details', id]);
  }
  saveArticle(e, article) {
    e.stopPropagation();
    article.is_saved = !article.is_saved;
    const info = { id: article.id, type: 'grant' };
    this.service.saveArticle(info).subscribe();
  }
  preventClick(e) {
    e.stopPropagation();
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
