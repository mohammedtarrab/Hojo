import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';
import { MatSelect } from '@angular/material/select';
import { finalize, Observable, pipe } from 'rxjs';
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
  @Input('padding') padding: string;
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
  preventEnter(event: any) {
    const keyboardEvent = event as KeyboardEvent;
    console.log(keyboardEvent.key);
    if (keyboardEvent.key === 'Enter') {
      event.preventDefault();
      keyboardEvent.preventDefault();
    }
  }
  closeDropdown(event, selectDropdown: MatSelect, control) {
    if (
      control.value === null ||
      control.value === undefined ||
      control.value.toString() === 0 ||
      !control.value
    ) {
      return;
    } else {
      event.preventDefault();
      selectDropdown.close(); 
      this.filter(); // Submit the form if the dropdown is not open
    }
    // if (selectDropdown.panelOpen) {
    // } else {
    // }
  }
  checkDropdownAndSubmit(event) {
    const activeDropdown = document.activeElement?.closest('.mat-select-panel');
    if (activeDropdown) {
      event.preventDefault(); // Prevent Enter from toggling dropdown
    } else {
      this.filter(); // Call the filter method to submit the form
    }
  }

  getData(field) {
    if (field?.callApiFunction && (!field?.data || field.data.length == 0)) {
      field.isLoading = true;
      console.log(field.isLoading);
      (field?.callApiFunction() as any)
        .pipe(
          finalize(() => {
            field.isLoading = false;
          })
        )
        .subscribe((res) => {
          field.data = res?.data || res;
        });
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
  getWidth(field: any): string {
    switch (field?.width) {
      case 'l':
        return '352px !important';
      case 'm':
        return '260px !important';
      default:
        return '168px !important';
    }
  }
}
