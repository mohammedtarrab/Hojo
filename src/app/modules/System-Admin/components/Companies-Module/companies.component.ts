import { Component, OnInit, ViewChild } from '@angular/core';
import { AgGridParent } from '../../ag-grid-parent.class';
import { AdminService } from '../../admin-service.service';
import { TranslateService } from '@ngx-translate/core';
import {
  ColDef,
  GridApi,
  GridReadyEvent,
  RowClickedEvent,
} from 'ag-grid-community';
import { ActivatedRoute, Router } from '@angular/router';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.scss'],
})
export class CompaniesComponent extends AgGridParent implements OnInit {
  @ViewChild('drawer') drawer;
  breadcrumbs$: Observable  <any[]>;

  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.adminManagment;
  rowData: any[];
  colDef: ColDef[];
  gridApis: GridApi; // Ensure this is of type GridApi
  api: GridApi; // Ensure this is of type GridApi
  gridWidth: number;
  gridColumnApi: any;
  listOfInputs = {
    employee_number: {
      name: 'name',
      type: 'number',
      control: 'employee_number',
    },
    employee_email: {
      name: 'name',
      type: 'number',
      control: 'employee_number',
    },
    employee_phone: {
      name: 'name',
      type: 'number',
      control: 'employee_number',
    },
  };
  constructor(
    public translateChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: DialogService,
    private adminService: AdminService
  ) {
    super(translateChild);
    this.colDef = [
      { headerName: 'S.No', field: 'number', flex: 1 },
      { headerName: 'name', field: 'name', flex: 1 },
      { headerName: 'city', field: 'city', flex: 1 },
      { headerName: 'area', field: 'area' },
      { headerName: 'industry', field: 'industry' },
      { headerName: 'status', field: 'status' },
    ];
    this.gridOptions = {
      rowSelection: 'single',
      onGridReady: (e) => {
        this.api = e.api;

        // if (!this.api.isDestroyed()) {
        //   this.api?.refreshHeader();
        // }
      },
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  gridReady(params: GridReadyEvent) {
    this.gridApis = params.api;
    this.gridColumnApi = params.columnApi;
    this.gridColumnApi.autoSizeAllColumns(); // Fits columns based on cell content
    params.api.refreshHeader();
    this.getCompaniesList();
  }

  rowClicked(e: RowClickedEvent) {
    // const columns = ['employee_number', 'name', 'email', 'registration_date'];
    // const showImpersonate = localStorage.getItem('impersonatedUser');
    // if (columns.includes(e.api.getFocusedCell()?.column.getColId())) {
    //   this.dialog.openDialog(UserInfoDialogComponent, {
    //     size: 'l',
    //     data: { show: showImpersonate ? false : true, user: e.data },
    //   });
    //   return;
    // }
    return;
  }

  getCompaniesList() {
    this.adminService
      .getCompaniesList(
        this.paginationConfig.current_page,
        this.paginationConfig.filter
      )
      .subscribe((res: any) => {
        this.rowData = res.data ? res.data : [];
        if (this.gridApis) {
          this.api?.setRowData(this.rowData);
          this.gridApis.refreshCells({ force: true });
        }
        if (res.meta) {
          this.paginationConfig.last_page = res.meta.last_page;
        }
      });
  }
  updatePage(page) {
    this.catchPagination(page);
    this.getCompaniesList();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getCompaniesList();
  }
  openFilter() {
    this.drawer.toggle();
  }
}
