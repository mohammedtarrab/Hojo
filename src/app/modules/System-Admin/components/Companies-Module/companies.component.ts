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
import { area, city, industry } from 'src/app/shared/constant/filter.constant';
import { StatusComponent } from '../../shared/cell-renderer/status/status.component';
import { ActionComponent } from '../../shared/cell-renderer/action/action.component';

@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.scss'],
})
export class CompaniesComponent extends AgGridParent implements OnInit {
  @ViewChild('drawer') drawer;
  breadcrumbs$: Observable<any[]>;

  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.admin;
  rowData: any[];
  colDef: ColDef[];
  gridApis: GridApi; // Ensure this is of type GridApi
  api: GridApi; // Ensure this is of type GridApi
  gridWidth: number;
  gridColumnApi: any;
  listOfInputs = {
    name: {
      name: 'name',
      type: 'input',
      control: 'name',
    },
    city: {
      name: 'city',
      type: 'selector',
      control: 'city',
      data: city,
    },
    area: {
      name: 'area',
      type: 'selector',
      control: 'area',
      data: area,
    },
    industry: {
      name: 'industry',
      type: 'selector',
      control: 'industry',
      data: industry,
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
      { headerName: 's.no', field: 'number' },
      { headerName: 'name', field: 'name', autoHeight: true, resizable: true },
      { headerName: 'city', field: 'city', autoHeight: true, resizable: true },
      { headerName: 'area', field: 'area', autoHeight: true, resizable: true },
      {
        headerName: 'industry',
        field: 'industry',
        autoHeight: true,
        resizable: true,
      },
      {
        headerName: 'status',
        field: 'status',
        width: 100,
        cellRenderer: StatusComponent,
      },
      {
        headerName: 'action',
        field: 'action',
        width: 100,
        cellRenderer: ActionComponent,
      },
    ];
    this.gridOptions = {
      rowSelection: 'single',

      onGridReady: (e) => {
        console.log(e.columnApi);
        this.api = e.api;
        e.api.sizeColumnsToFit();

        // Refresh header in case there are styling updates
        e.api.refreshHeader();
        window.addEventListener('resize', () => {
          e.api.sizeColumnsToFit();
        });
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
    console.log(e.api.getFocusedCell()?.column.getColId());
    const columnClick =
      e?.api?.getFocusedCell()?.column.getColId().toString() ?? '';
    const columns = ['number', 'name', 'city', 'area', 'industry'];
    if (columns.includes(columnClick)) {
      this.router.navigate(['dashboard/company-details']);
    }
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
