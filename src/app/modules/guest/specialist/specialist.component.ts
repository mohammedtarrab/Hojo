import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';
import { Specialist } from 'src/app/shared/components/specialists-list/specialists-list.component';
import { availableRoutes } from 'src/app/core/constants/routes';
import { GuestService } from '../services/guest-service.service';
import {
  acceptance,
  area,
  city,
  industry,
  order,
  sort,
} from 'src/app/shared/constant/filter.constant';

@Component({
  selector: 'app-specialist',
  templateUrl: './specialist.component.html',
  styleUrls: ['./specialist.component.scss'],
})
export class SpecialistComponent implements OnInit {
  specialists: Specialist[];
  all_specialist: any;
  fieldsRow1: any;
  fieldsRow2: any;
  endPoint: any = '';
  metaData: any = { current_page: 1, last_page: 1 };
  filterGroup1: any;
  filterGroup2: any;
  accessTranslation = availableRoutes.guest;
  current_page = 1;
  filterValue: any;
  constructor(private auth: AuthService, private service: GuestService) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.getSpecialist();
    // this.specialists = [
    //   {
    //     image: '../../../../assets/image/back.png', // Replace with actual image path
    //     name: 'Schowalter Dorthy',
    //     description: 'Adipisci quia dolorom voluptates ut provident natus.',
    //     location: 'Mollie Springs, Ortizstad',
    //   },
    //   {
    //     image: '../../../../assets/image/back.png',
    //     name: 'Gottlieb Bernhard',
    //     description: 'Adipisci quia dolorom voluptates ut provident natus.',
    //     location: 'Barton Ramp, Darwinburgh',
    //   },
    //   {
    //     image: '../../../../assets/image/back.png',
    //     name: 'Bailey Elna',
    //     description: 'Adipisci quia dolorom voluptates ut provident natus.',
    //     location: 'Marco Ports, Nobbleburgh',
    //   },
    //   {
    //     image: '../../../../assets/image/back.png',
    //     name: 'Mitchell Colleen',
    //     description: 'Adipisci quia dolorom voluptates ut provident natus.',
    //     location: 'Kali Crossing, Cummerlandland',
    //   },
    //   {
    //     image: '../../../../assets/image/back.png',
    //     name: 'Smith John',
    //     description: 'Expert in financial planning and wealth management.',
    //     location: 'Riverdale, New York',
    //   },
    //   {
    //     image: '../../../../assets/image/back.png',
    //     name: 'Emily Rydell',
    //     description:
    //       'Skilled in digital marketing and online growth strategies.',
    //     location: 'Brooklyn Heights, New York',
    //   },
    // ];
    // this.auth.getSpecialists(this.current_page).subscribe((res) => {
    //   this.specialists = res;
    //   this.meta = res.meta;
    // });
  }
  getSpecialist() {
    const params = { ...this.filterValue, page: this.metaData.current_page };
    this.service.getSpecialist(params).subscribe((res) => {
      this.specialists = res.data;
      this.metaData = res.meta;
      this.all_specialist = res?.all_specialist;
    });
  }
  updatePage(event) {
    this.metaData.current_page = event; // Update the current page
    this.getSpecialist(); // Fetch the gran
  }
  applyChanges(page: any) {}

  updateFilter(event) {
    this.filterValue = { ...event };
    this.metaData.current_page = 1;
    this.getSpecialist(); // Load initial data
  }
  initFormGroup() {
    this.filterGroup1 = {
      name: {
        label: 'name',
        placeholder: 'enter_name',
        type: 'input',
        width: 'l',
        control: 'name',
      },
      Area: {
        label: 'area',
        type: 'select',
        options: area,
        control: 'area',
        width: 's',
      },
      City: {
        label: 'city',
        type: 'select',
        options: city,
        control: 'city',
        width: 's',
      },
      grantType: {
        type: 'selector',
        label: 'grant-type',
        control: 'grant_type',
        data: [],
        callApiFunction: () => this.auth.getGrantType(),
        width: 's',
      },
    };
    // Sort: {
    //   label: 'sort',
    //   type: 'select',
    //   options: sort,
    //   width: 's',
    //   control: 'sort',
    // },
    // Order: {
    //   label: 'order',
    //   type: 'select',
    //   options: order,
    //   width: 's',
    //   control: 'order',
    // },
    // Acceptance: {
    //   label: 'acceptance',
    //   type: 'select',
    //   options: acceptance,
    //   width: 's',
    //   control: 'acceptance',
    // },

    // ),
    // (this.filterGroup2 = {
    //   Deadline: {
    //     label: 'deadline',
    //     type: 'select',
    //     options: [
    //       { id: 1, name: 'Japan' },
    //       { id: 1, name: 'Japan' },
    //       { id: 1, name: 'Japan' },
    //     ],
    //     control: 'deadline',
    //     width: 'm',
    //   },
    //   Industry: {
    //     label: 'industry',
    //     type: 'select',
    //     options: industry,
    //     control: 'industry',
    //     width: 'm',
    //   },
    //   Area: {
    //     label: 'area',
    //     type: 'select',
    //     options: area,
    //     control: 'area',
    //     width: 'm',
    //   },
    //   City: {
    //     label: 'city',
    //     type: 'select',
    //     options: city,
    //     control: 'city',
    //     width: 'm',
    //   },
    //   Amount: {
    //     label: 'amount',
    //     placeholder: 'enter_amount',
    //     type: 'input',
    //     typeofInput: 'number',
    //     control: 'amount',
    //     width: 'm',
    //   },
    // });
  }
}
