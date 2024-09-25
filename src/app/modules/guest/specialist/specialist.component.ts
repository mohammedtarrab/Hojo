import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';
import { Specialist } from 'src/app/shared/components/specialists-list/specialists-list.component';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-specialist',
  templateUrl: './specialist.component.html',
  styleUrls: ['./specialist.component.scss'],
})
export class SpecialistComponent implements OnInit {
  specialists: Specialist[];
  fieldsRow1: any;
  fieldsRow2: any;
  endPoint: any = '';
  metaData: any = { current_page: 1, last_page: 10 };
  filterGroup1: any;
  filterGroup2: any;
  accessTranslation = availableRoutes.guest;
  current_page = 1;

  constructor(private auth: AuthService) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.specialists = [
      {
        image: '../../../../assets/image/back.png', // Replace with actual image path
        name: 'Schowalter Dorthy',
        description: 'Adipisci quia dolorom voluptates ut provident natus.',
        location: 'Mollie Springs, Ortizstad',
      },
      {
        image: '../../../../assets/image/back.png',
        name: 'Gottlieb Bernhard',
        description: 'Adipisci quia dolorom voluptates ut provident natus.',
        location: 'Barton Ramp, Darwinburgh',
      },
      {
        image: '../../../../assets/image/back.png',
        name: 'Bailey Elna',
        description: 'Adipisci quia dolorom voluptates ut provident natus.',
        location: 'Marco Ports, Nobbleburgh',
      },
      {
        image: '../../../../assets/image/back.png',
        name: 'Mitchell Colleen',
        description: 'Adipisci quia dolorom voluptates ut provident natus.',
        location: 'Kali Crossing, Cummerlandland',
      },
      {
        image: '../../../../assets/image/back.png',
        name: 'Smith John',
        description: 'Expert in financial planning and wealth management.',
        location: 'Riverdale, New York',
      },
      {
        image: '../../../../assets/image/back.png',
        name: 'Emily Rydell',
        description:
          'Skilled in digital marketing and online growth strategies.',
        location: 'Brooklyn Heights, New York',
      },
    ];
    // this.auth.getSpecialists(this.current_page).subscribe((res) => {
    //   console.log(res);
    //   this.specialists = res;
    //   this.meta = res.meta;
    // });
  }
  updateData(event) {
    console.log(event);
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
    console.log(page);
  }
}
