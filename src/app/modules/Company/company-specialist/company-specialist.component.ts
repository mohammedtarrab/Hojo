import { Component, OnInit } from '@angular/core';
import { area, city } from 'src/app/shared/constant/filter.constant';
import { SpecialistService } from '../../Specialist/Services/specialist.service';
import { Specialist } from 'src/app/shared/components/specialists-list/specialists-list.component';
import { CanComponentDeactivate } from 'src/app/core/guards/CanDeactivate.guard';
import { AuthService } from '../../auth/services/auth.service';
import { GuestService } from '../../guest/services/guest-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-company-specialist',
  templateUrl: './company-specialist.component.html',
  styleUrls: ['./company-specialist.component.scss'],
})
export class CompanySpecialistComponent implements OnInit {
  filters: any;
  constructor(
    private service: SpecialistService,
    private guest: GuestService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  specialist: Specialist[];
  all_specialist: any;
  paginationConfig = { current_page: 1, last_page: 1 };
  // filterObject = {
  //   name: { label: 'Name', placeholder:'Name',type: 'input', control: 'name',width:'l' },
  //   city: { label: 'City', type: 'select', control: 'city' },
  //   area: { label: 'Area', type: 'select', control: 'area' },
  //   grantType: { type:'selector',control:'grant_type',callApiFunction:()=> this.service.grantType()},
  // };
  filterObject = {
    name: {
      label: 'Name',
      placeholder: 'name',
      type: 'input',
      control: 'name',
      width: 'l',
    },
    city: {
      label: 'City',
      type: 'select',
      control: 'city',
      options: city,
      width: 's',
    },
    area: {
      label: 'Area',
      type: 'select',
      control: 'area',
      options: area,
      width: 's',
    },
    grantType: {
      type: 'selector',
      label: 'Grant Type',
      control: 'grant_type',
      data: [],
      callApiFunction: () => this.service.grantType(),
      width: 's',
    },
  };
  ngOnInit(): void {
    this.service.first = 0;
    const isEmpty = (obj: object): boolean => {
      return Object.keys(obj).length === 0;
    };
    this.route?.queryParams?.subscribe((params) => {
      if (params && !isEmpty(params)) {
        this.allSpecialist(params);
        this.service.grantType().subscribe((res) => {
          this.filterObject.grantType.data = res.data;
          this.guest.g_type.setValue(+params['grant_type']);
          this.service.grant_typeControl = this.guest.g_type;
        });
      } else {
        this.service.query = 0;
        this.guest.g_type.setValue('');
        this.service.grant_typeControl.setValue('');
        this.allSpecialist();
      }
    });
    // this.clearQueryParams();
  }

  // clearQueryParams(): void {
  //   // This will remove the query parameters and navigate to the same route
  //   this.router.navigate([], {
  //     queryParams: {},
  //     queryParamsHandling: 'merge', // Optionally merge with existing query params
  //   });
  // }
  allSpecialist(e?) {
    this.service
      .getSpecialist(this.paginationConfig.current_page, e)
      .subscribe((res) => {
        this.specialist = res.data;
        this.paginationConfig = res.meta;
        this.all_specialist = res.all_specialist;
      });
  }
  updateFilter(event) {
    this.allSpecialist(event);
  }
  updatePage(event) {
    this.paginationConfig.current_page = event;
    this.allSpecialist();
  }
}
