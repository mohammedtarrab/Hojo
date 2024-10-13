import { Component } from '@angular/core';
import { area, city } from 'src/app/shared/constant/filter.constant';
import { SpecialistService } from '../../Specialist/Services/specialist.service';
import { Specialist } from 'src/app/shared/components/specialists-list/specialists-list.component';

@Component({
  selector: 'app-company-specialist',
  templateUrl: './company-specialist.component.html',
  styleUrls: ['./company-specialist.component.scss'],
})
export class CompanySpecialistComponent {
  constructor(private service: SpecialistService) {}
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
    console.log('tarrab');
    this.allSpecialist();
  }
  allSpecialist(filter?) {
    this.service
      .getSpecialist(this.paginationConfig.current_page, filter)
      .subscribe((res) => {
        console.log(res);
        this.specialist = res.data;
        this.paginationConfig = res.meta;
        this.all_specialist = res.all_specialist;
      });
  }
  updateFilter(event) {
    console.log(event);
    this.allSpecialist(event);
  }
  updatePage(event) {
    this.paginationConfig.current_page = event;
    this.allSpecialist();
  }
}
