import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ViewChild,
  OnDestroy,
} from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MatDrawer } from '@angular/material/sidenav';
import { GridApi, GridOptions, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, finalize } from 'rxjs';
import { MatSelect } from '@angular/material/select';
import { TranslateService } from '@ngx-translate/core';
import { isArray } from 'lodash';
import { AdminService } from '../../../admin-service.service';
@Component({
  selector: 'app-filter-table',
  templateUrl: './filter-table.component.html',
  styleUrls: ['./filter-table.component.scss'],
})
export class FilterTableComponent implements OnInit, OnChanges, OnDestroy {
  @Input('drawer') drawer: MatDrawer;

  /**
   * Configuration for the fields in the filter form.
   */
  @Input('fields') fields: any;

  /**
   * Indicates whether the filter panel is for searching.
   */
  @Input('search') search: boolean;

  /**
   * AG-Grid options for displaying the table.
   */
  @Input('gridOptions') gridOptions: GridApi<any>;

  /**
   * Service for fetching data to populate the table.
   */
  @Input('service') service: any;

  /**
   * Action to perform when applying the filter.
   */
  @Input('action') action: any;

  /**
   * Initial form values for the filter.
   */
  @Input('formValue') formValue: any;

  /**
   * Indicates whether to emit the filter configuration.
   */
  @Input('outFilter') outFilter: boolean;

  /**
   * Translation key for accessing translations.
   */
  accessTranslation: availableRoutes.filter;

  /**
   * Event emitted with pagination configuration.
   */
  @Output('paginationConfig') paginationConfig: EventEmitter<any> =
    new EventEmitter();

  /**
   * Reference to the MatSelect component for multiple selection.
   */
  @ViewChild('multipleSelect') multipleSelect: MatSelect;

  /**
   * Indicates whether data is being loaded.
   */
  isLoading: boolean = false;

  /**
   * Subscriptions for start values in the form.
   */
  subStart$: Subscription[] = [];

  /**
   * Subscriptions for end values in the form.
   */
  subEnd$: Subscription[] = [];

  /**
   * Subscription for date range changes in the form.
   */
  dateRangeSub$: Subscription;

  /**
   * Indicates whether there is an invalid range between values.
   */
  invalidRangeBetween: boolean = false;

  /**
   * Array containing the table data.
   */
  private rowData = [];

  /**
   * UntypedFormGroup for managing the filter form.
   */
  public formGroup: UntypedFormGroup;

  /**
   * Translation key for filter-related translations.
   */
  public filterTranslation = availableRoutes.filter;

  /**
   * Indicates whether there is an invalid date range.
   */
  invalidDateRange: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public translate: TranslateService,
    private serviceAdmin: AdminService
  ) {}

  /**
   * Initializes the component and sets up the form based on configuration.
   */
  ngOnInit(): void {
    this.initForm();

    if (Object.keys(this.route.snapshot.queryParams).length > 1) {
      const filterObj = { ...this.route.snapshot.queryParams };
      for (let key in this.fields) {
      }
      const obj = { ...this.route.snapshot.queryParams, ...filterObj };
      for (const key in obj) {
        if (!isNaN(obj[key])) obj[key] = Number(obj[key]);
        if (isArray(obj[key])) {
          obj[key] = obj[key].map((e) => {
            if (!isNaN(e)) return Number(e);
            return e;
          });
        }
      }
      for (let key in this.fields) {
        if (typeof this.fields[key]?.callApiFunction === 'function') {
          if (this.fields[key].control && obj[this.fields[key].control]) {
            if (!isArray(obj[this.fields[key].control]))
              obj[this.fields[key].control] = [obj[this.fields[key].control]];
            this.getData(this.fields[key]);
          }
        } else if (this.fields[key].multiple) {
          if (!isArray(obj[this.fields[key].control]))
            obj[this.fields[key].control] = [obj[this.fields[key].control]];
        }
      }
      this.formGroup.patchValue({ ...obj });
    }
  }

  /**
   * Responds to changes in input properties and updates the form values.
   */
  ngOnChanges(changes: SimpleChanges) {
    if (changes['formValue']?.currentValue) {
      this.formGroup.patchValue(changes['formValue']?.currentValue, {
        emitEvent: false,
      });
    }
  }

  /**
   * Initializes the form based on the provided fields configuration.
   */
  initForm(): void {
    /** Object to store form controls based on fields configuration. */
    const form = {};
    // Loop through each field in the configuration
    for (let field in this.fields) {
      // Check if the field control is an array
      if (!isArray(this.fields[field].control)) {
        // Create a form control for a single field
        form[this.fields[field].control] = new UntypedFormControl(null);
      } else {
        // Create form controls for each item in the array
        this.fields[field].control.forEach((control) => {
          form[control] = new UntypedFormControl(null);
        });
      }
    }

    let index = 0;
    // Create the form group using the form controls
    this.formGroup = new UntypedFormGroup(form);
  }

  /**
   * Returns an array of keys from the fields configuration.
   * @returns {string[]} - Array of keys from the fields configuration.
   */
  getKeys(): string[] {
    return Object.keys(this.fields);
  }

  /**
   * Fetches data for a field using an API call if needed.
   * @param {any} field - Field configuration object.
   */
  getData(field) {
    if (field?.callApiFunction && (!field?.data || field.data.length == 0)) {
      field.isLoading = true;
      field
        ?.callApiFunction()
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

  /**
   * Applies the filter and emits the pagination configuration.
   */
  applyFilter() {
    if (this.outFilter) {
      this.paginationConfig.emit({ formValue: this.formGroup.value });
      return;
    }
    this.service
      .filterTableFields(this.formGroup.value, this.action)
      .subscribe((res) => {
        this.gridOptions.setRowData(res.data);
        let meta = { ...res.meta, formValue: this.formGroup.value };
        this.paginationConfig.emit(meta);
      });
  }

  /**
   * Determines the panel type for styling.
   * @returns {string} - CSS selector for determining the panel type.
   */
  determine() {
    return this.search ? '.search-panel' : '.filter-panel';
  }

  /**
   * Resets the form values and fetches data based on the initial service.
   */
  reset() {
    if (this.outFilter) {
      let isEmpty = true;
      for (let key in this.formGroup.controls) {
        if (!!this.formGroup.controls[key].value) {
          isEmpty = false;
          break;
        }
      }
      this.formGroup.reset();
      this.paginationConfig.emit({ formValue: null });
      this.router.navigate([], { queryParams: { page: 1 } });
      return;
    }
    this.service.subscribe((res: any) => {
      this.rowData = res.data ? res.data : [];
      this.gridOptions?.setRowData(this.rowData);
      this.formGroup.reset();
      let meta = { ...res.meta, formValue: this.formGroup.value };
      this.paginationConfig.emit(meta);
    });
  }

  /**
   * Toggles the side panel.
   */
  close() {
    this.drawer.toggle();
  }

  /**
   * Cleans up subscriptions when the component is destroyed.
   */
  ngOnDestroy(): void {
    this.subStart$.forEach((s) => {
      s.unsubscribe();
    });
    this.subEnd$.forEach((s) => {
      s.unsubscribe();
    });
  }
}
