import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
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
          if (controlName === 'grant_type')
            this.service.g_type = form1[controlName];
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
  reset() {
    this.resetControl();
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
  resetControl(): void {
    if (this.filterGroup1 && this.filterGroup1['controls']) {
      for (let key in this.filterGroup1['controls']) {
        this.filterGroup1['controls'][key].setValue('');
      }
    }
    if (this.filterGroup2 && this.filterGroup2['controls']) {
      for (let key in this.filterGroup2['controls']) {
        this.filterGroup2['controls'][key].setValue('');
      }
    }
    this.paginationConfig.emit(null);
  }
  preventEnter(event: any) {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === 'Enter') {
      event.preventDefault();
      keyboardEvent.preventDefault();
    }
  }
  closeDropdown(event, selectDropdown: MatSelect) {
    event.preventDefault();
    selectDropdown.close();
    this.filter();
    // if (
    //   control.value === null ||
    //   control.value === undefined ||
    //   control.value.toString() === 0 ||
    //   !control.value
    // ) {
    //   return;
    // }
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
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
      return;
    }
  }
  validateOnPaste(event: ClipboardEvent): void {
    const pastedText = event.clipboardData?.getData('text');
    if (pastedText && !/^\d+$/.test(pastedText)) {
      event.preventDefault();
    }
  }
  getWidth(field: any): string {
    switch (field?.width) {
      case 'xl':
        return '300px !important';
      case 'l':
        return '280px !important';
      // return '352px !important';
      case 'm':
        return '260px !important';
      default:
        return '168px !important';
    }
  }
}
