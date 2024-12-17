import { Component } from '@angular/core';
import {
  acceptance,
  area,
  industry,
  order,
  sort,
} from 'src/app/shared/constant/filter.constant';
import {
  Grants,
  GrantsApiResponse,
} from '../../auth/interfaces/auth.interface';
import { AuthService } from '../../auth/services/auth.service';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-company-grants',
  templateUrl: './company-grants.component.html',
  styleUrls: ['./company-grants.component.scss'],
})
export class CompanyGrantsComponent {
  totalGrants: any = 2000;
  accessTranslation = availableRoutes.layout;
  searchResults: any;
  allGrants: any;
  fieldsRow1: any;
  fieldsRow2: any;
  endPoint: any = '';
  metaData: any = { current_page: 1, last_page: 1 };
  filterGroup1: any;
  filterGroup2: any;
  filterValue: any = {};
  grants: Grants[];
  constructor(private auth: AuthService) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.getGrants();
  }
  catchFilter(filterGroup: any) {
    this.filterValue = { ...filterGroup };
    this.metaData.current_page = 1;
    this.getGrants();
  }
  getGrants() {
    const params = { ...this.filterValue, page: this.metaData.current_page };
    this.auth.getGrants(params).subscribe((res: GrantsApiResponse) => {
      this.allGrants = res.all_grants;
      this.metaData = res.meta;
      this.searchResults = res.search_result;
      this.grants = res.data;
      // this.grants = res.data.slice(0, 3);
      // this.grants = this.grants.map((grant) => {
      //   return {
      //     ...grant,
      //     target_area_search: grant.target_area_search
      //       .split(' / ')
      //       .slice(0, 3)
      //       .join(' / '),
      //   };
      // });
    });
  }
  applyChanges(page: any) {
    this.metaData.current_page = page; // Update the current page
    this.getGrants(); // Fetch the gran
  }
  initFormGroup() {
    (this.filterGroup1 = {
      title: {
        label: 'title',
        placeholder: 'enter_title',
        type: 'input',
        width: 'l',
        control: 'keyword',
      },
      Sort: {
        label: 'sort',
        type: 'select',
        options: sort,
        width: 's',
        control: 'sort',
      },
      Order: {
        label: 'order',
        type: 'select',
        options: order,
        width: 's',
        control: 'order',
      },
      Acceptance: {
        label: 'acceptance',
        type: 'select',
        options: acceptance,
        width: 's',
        control: 'acceptance',
      },
    }),
      (this.filterGroup2 = {
        // Deadline: {
        //   label: 'deadline',
        //   type: 'select',
        //   options: [
        //     { id: 1, name: 'Japan' },
        //     { id: 1, name: 'Japan' },
        //     { id: 1, name: 'Japan' },
        //   ],
        //   control: 'deadline',
        //   width: 'm',
        // },
        Industry: {
          label: 'industry',
          type: 'select',
          options: industry,
          control: 'industry',
          width: 'm',
        },
        Area: {
          label: 'area',
          type: 'select',
          options: area,
          control: 'area',
          width: 'm',
        },
        Amount: {
          label: 'amount',
          placeholder: 'any',
          type: 'input',
          typeofInput: 'number',
          control: 'amount',
          width: 'm',
        },
        grantType: {
          type: 'selector',
          label: 'grant-type',
          control: 'grant_type',
          data: [],
          callApiFunction: () => this.auth.getGrantType(),
          width: 'm',
        },
      });
  }
}
