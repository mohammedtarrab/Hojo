import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent implements OnInit {
  accessTranslation = availableRoutes.filter;

  @Input('fieldsRow1') fields1: any;
  @Input('fieldsRow2') fields2?: any = null;
  @Input('outer') outer = false;
  @Input('endPoint') endPoint: any;
  @Input('metaData') metaData: any;
  moreFilter: boolean = false;
  @Input('guest') guest = false;
  close = this.moreFilter ? true : false;
  @Output('paginationConfig') paginationConfig: EventEmitter<any> =
    new EventEmitter();

  public filterGroup1: UntypedFormGroup;
  public filterGroup2: UntypedFormGroup;
  page = 1;

  constructor(private fb: FormBuilder, private service: GuestService) {}

  public get getKeys1() {
    return Object.keys(this.fields1 || {});
  }

  public get getKeys2() {
    return Object.keys(this.fields2 || {});
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm() {
    // Create form controls for filterGroup1
    const form1 = {};
    if (this.fields1) {
      for (let key in this.fields1) {
        const controlName = this.fields1[key].control;
        if (controlName) {
          form1[controlName] = new UntypedFormControl('');
        }
      }
      this.filterGroup1 = new UntypedFormGroup(form1);
    }
    if (this.fields2) {
      for (let key in this.fields2) {
        const controlName = this.fields2[key].control;
        if (controlName) {
          form1[controlName] = new UntypedFormControl('');
        }
      }
      this.filterGroup2 = new UntypedFormGroup(form1);
    }
  }

  filter() {
    const comineGroup = Object.assign(
      {},
      this.filterGroup1.value,
      this.filterGroup2?.value
    );
    console.log(comineGroup);
    if (this.filterGroup1 || this.filterGroup2) {
      this.paginationConfig.emit(comineGroup);
      // this.service
      //   .filterTableFields(
      //     comineGroup,
      //     this.endPoint,
      //     this.metaData.current_page
      //   )
      //   .subscribe((res) => {
      //     let meta = { ...res.meta, formValue: comineGroup.value };
      //   });
    }
  }
  validateNumberInput(event): void {
    const invalidChars = ['e', 'E', '+', '-', '='];
    // Prevent invalid characters from being entered
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
      return;
    }
  }
}
