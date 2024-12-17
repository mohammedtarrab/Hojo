import {
  Component,
  Injectable,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { AdminService } from './admin-service.service';
import { Subscription } from 'rxjs';
import {
  ColDef,
  GetRowIdParams,
  GridApi,
  GridOptions,
} from 'ag-grid-community';
import { QueryParams } from './shared/interfaces/query.interface';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { isArray } from 'lodash';
import { OverlayComponent } from './shared/components/filter-list/overlay/overlay.component';

// @Component({})
@Injectable({
  providedIn: 'root',
})
export class AgGridParent implements OnInit, OnDestroy {
  private languageSub: Subscription;
  public gridOptions: GridOptions;
  public defaultOption: ColDef;
  public defaultGridOptions: GridOptions;
  public paginationConfig: QueryParams = { current_page: 1, last_page: 1 };
  public gridApi: any;

  private rtr = inject(Router);
  private rt = inject(ActivatedRoute);
  public showPaginate = true;
  constructor(private translateService: TranslateService) {
    this.defaultGridOptions = {
      pagination: true,
      paginationPageSize: 15,
      suppressHorizontalScroll: true, // Prevents unnecessary horizontal scrolling
      domLayout: 'autoHeight', // Adjusts the grid's height automatically based on content
    };
    this.defaultOption = {
      resizable: true,
      wrapText: false,
      suppressMovable: true,
      sortable: false,
      unSortIcon: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,

      // cellStyle: {
      //   overflow: 'hidden',
      //   'white-space': 'no-wrap',
      //   'text-overflow': 'ellipsis',
      // },
      headerClass: 'headerCell',
    };
  }
  ngOnInit(): void {
    // Subscribe to language change events
    // this.languageSub = this.translateService.onLangChange.subscribe((event) => {
    //   this.gridApi.refreshHeader();
    // });
    this.languageSub = this.translateService.onLangChange.subscribe((event) => {
      this.gridOptions?.api?.refreshHeader();
    });

    // Set initial configuration
    this.setConfiguration();

    // Handle initial navigation based on query parameters
    if (!this.rt.snapshot.queryParams['page'] && this.showPaginate) {
      this.rtr.navigate([], {
        relativeTo: this.rt,
        queryParams: { page: this.paginationConfig.current_page },
        queryParamsHandling: 'merge',
      });
    }

    // Check for existing query parameters and update pagination configuration
    if (Object.keys(this.rt.snapshot.queryParams).length >= 1) {
      this.paginationConfig = {
        filter: { ...this.rt.snapshot.queryParams },
        current_page: this.rt.snapshot.queryParams['page'],
      };

      // Parse 'datePickerRange' if present in query parameters
      if (this.rt.snapshot.queryParams['datePickerRange']) {
        this.paginationConfig.filter = {
          ...this.paginationConfig.filter,
          datePickerRange: JSON.parse(
            this.rt.snapshot.queryParams['datePickerRange']
          ),
        };
      }

      // Remove 'page' from filter and set to null if filter is empty
      delete this.paginationConfig['filter']['page'];
      if (Object.keys(this.paginationConfig['filter']).length === 0) {
        this.paginationConfig['filter'] = null;
      }
    }
  }
  handlePage(page: any) {
    if (this.paginationConfig && this.showPaginate) {
      this.paginationConfig = page;
    }
  }
  catchPagination(page: number) {
    if (this.showPaginate) {
      this.rtr.navigate([], {
        relativeTo: this.rt,
        queryParams: { page },
        queryParamsHandling: 'merge',
      });
      this.paginationConfig = {
        ...this.paginationConfig,
        current_page: page,
      };
    }
  }
  catchFilterData(formValue: any): void {
    this.paginationConfig.filter = formValue;
    this.paginationConfig = { ...this.paginationConfig, current_page: 1 };
    this.rtr.navigate([], {
      relativeTo: this.rt,
      queryParams: this.filterEmptyObjectValues({ ...formValue }),
      queryParamsHandling: 'merge',
    });
  }
  filterEmptyObjectValues(obj: any): any {
    for (let key in obj) {
      if (obj[key] === '') obj[key] = null;
      if (typeof obj[key] === 'object' && obj[key]?.start && obj[key]?.end)
        obj[key] = JSON.stringify(obj[key]);
      if (
        typeof obj[key] === 'object' &&
        obj[key] !== null &&
        !isArray(obj[key]) &&
        (!obj[key]?.start || !obj[key]?.end)
      )
        obj[key] = null;
    }
    return obj;
  }
  setConfiguration() {
    this.gridOptions.getRowId = (params: GetRowIdParams) => {
      return params.data.id.toString();
    };
    // this.gridOptions.onColumnResized = this.onColumnResized.bind(this);
    this.gridOptions.noRowsOverlayComponent = OverlayComponent;
    this.gridOptions.headerHeight = 40;
    this.gridOptions.animateRows = false;
    this.gridOptions.suppressLoadingOverlay = true;
    this.gridOptions.tooltipShowDelay = 0;
    this.gridOptions.enableBrowserTooltips = false;
    this.gridOptions.tooltipMouseTrack = false;
    // if (this.gridOptions) {
    //   this.gridOptions.getRowStyle = (params: any) => {
    //     return { 'border-bottom': '1px solid var(--white-light)' };
    //   };
    // }
  }

  localizeHeader(parameters: any): string {
    const headerIdentifier = parameters?.colDef?.headerName;
    const accessTranslation = parameters?.context.translate;

    if (parameters.context?.componentParent?.skipTrans) {
      if (!parameters?.colDef?.headerComponentParams?.withTrans)
        return headerIdentifier;
      return this.translateService.instant(
        `${accessTranslation}.${headerIdentifier || ''}`
      );
    } else {
      if (parameters?.colDef?.headerComponentParams?.skipTrans)
        return headerIdentifier;
      if (headerIdentifier)
        return this.translateService.instant(
          `${accessTranslation}.${headerIdentifier || ''}`
        );
      return '';
    }
  }
  ngOnDestroy(): void {
    this.languageSub.unsubscribe();
  }
}
