import { Component, Input, OnInit } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Grants } from 'src/app/modules/auth/interfaces/auth.interface';
import { GrantsApiResponse } from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
@Component({
  selector: 'app-grants-list',
  templateUrl: './grants-list.component.html',
  styleUrls: ['./grants-list.component.scss'],
})
export class GrantsListComponent implements OnInit {
  @Input('grants') grants: Grants[] = [];
  @Input('guestRole') guestRole = true;
  @Input('accessTranslation') accessTranslation: string;
  page = 1;
  constructor(private auth: AuthService) {}
  ngOnInit(): void {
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
}
