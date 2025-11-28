import { Component, OnInit } from '@angular/core';
import { SpecialistService } from '../../Services/specialist.service';
import { area, city } from 'src/app/shared/constant/filter.constant';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
export interface Specialist {
  address: string;
  bio: string;
  id: number;
  image: string;
  name: string;
  grant_types: any[];
}
@Component({
  selector: 'app-all-specialist',
  templateUrl: './all-specialist.component.html',
  styleUrls: ['./all-specialist.component.scss'],
})
export class AllSpecialistComponent implements OnInit {
  constructor(
    private service: SpecialistService,
    private guestService: GuestService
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
      label: 'name',
      placeholder: 'name',
      type: 'input',
      control: 'name',
      width: 'l',
    },
    city: {
      label: 'city',
      type: 'select',
      control: 'city',
      options: city,
      width: 's',
    },
    area: {
      label: 'area',
      type: 'select',
      control: 'area',
      options: area,
      width: 's',
    },
    grantType: {
      type: 'selector',
      label: 'grant-type',
      control: 'grant_type',
      data: [],
      callApiFunction: () => this.service.grantType(),
      width: 's',
    },
  };
  ngOnInit(): void {
    this.allSpecialist();
    this.guestService.activeList = '';
  }
  allSpecialist(filter?) {
    this.service
      .getSpecialist(this.paginationConfig.current_page, filter)
      .subscribe((res) => {
        this.specialist = res.data;
        this.paginationConfig = res.meta;
        this.all_specialist = res.all_specialist;
      });
  }
  updateFilter(event) {
    this.paginationConfig.current_page = 1;
    this.allSpecialist(event);
  }
  updatePage(event) {
    this.paginationConfig.current_page = event;
    this.allSpecialist();
  }
}
