import { Component, OnInit } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { GrantsApiResponse } from 'src/app/modules/auth/interfaces/auth.interface';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Component({
  selector: 'app-grants',
  templateUrl: './grants.component.html',
  styleUrls: ['./grants.component.scss'],
})
export class GrantsComponent implements OnInit {
  accessTranslation = availableRoutes.layout;
  searchResults: any = 59;
  allGrants: any = 5280;
  fieldsRow1: any;
  fieldsRow2: any;
  endPoint: any = '';
  metaData: any = { current_page: 1, last_page: 10 };
  filterGroup1: any;
  filterGroup2: any;
  grants: import('c:/Users/EXPERT/Desktop/hojo/src/app/modules/auth/interfaces/auth.interface').Grants[];
  constructor(private auth: AuthService) {}
  ngOnInit(): void {
    this.initFormGroup();
  }
  catchFilter(filterGroup: any) {}
  initFormGroup() {
    (this.filterGroup1 = {
      Keyword: {
        label: 'keyword',
        placeholder: 'keyword',
        type: 'input',
        width: 'l',
        control: 'keyword',
      },
      Sort: {
        label: 'sort',
        type: 'select',
        options: [
          { id: 1, name: 'Japan' },
          { id: 1, name: 'Japan' },
          { id: 1, name: 'Japan' },
        ],
        width: 's',
        control: 'sort',
      },
      Order: {
        label: 'order',
        type: 'select',
        options: [
          { id: 1, name: 'Japan' },
          { id: 1, name: 'Japan' },
          { id: 1, name: 'Japan' },
        ],
        width: 's',
        control: 'order',
      },
      Acceptance: {
        label: 'acceptance',
        type: 'select',
        options: [
          { id: 1, name: 'Japan' },
          { id: 1, name: 'Japan' },
          { id: 1, name: 'Japan' },
        ],
        width: 's',
        control: 'acceptance',
      },
    }),
      (this.filterGroup2 = {
        Deadline: {
          label: 'deadline',
          type: 'select',
          options: [
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
          ],
          control: 'deadline',
          width: 'm',
        },
        Industry: {
          label: 'industry',
          type: 'select',
          options: [
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
          ],
          control: 'industry',
          width: 'm',
        },
        Area: {
          label: 'area',
          type: 'select',
          options: [
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
          ],
          control: 'area',
          width: 'm',
        },
        City: {
          label: 'city',
          type: 'select',
          options: [
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
          ],
          control: 'city',
          width: 'm',
        },
        Amount: {
          label: 'amount',
          type: 'select',
          options: [
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
            { id: 1, name: 'Japan' },
          ],
          control: 'amount',
          width: 'm',
        },
      });
  }
  applyChanges(page: any) {
    this.auth.getGrants(page).subscribe((res: GrantsApiResponse) => {
      this.metaData.current_page = page;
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
  }
}
