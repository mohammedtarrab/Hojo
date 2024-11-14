import { Component, OnInit, ViewChild } from '@angular/core';
import { AgGridParent } from '../../../ag-grid-parent.class';
import { AdminService } from '../../../admin-service.service';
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
import {
  statusAdmin,
  statusGrant,
} from 'src/app/shared/constant/filter.constant';
import { StatusComponent } from '../../../shared/cell-renderer/status/status.component';

@Component({
  selector: 'app-admin-grants',
  templateUrl: './admin-grants.component.html',
  styleUrls: ['./admin-grants.component.scss'],
})
export class AdminGrantsComponent extends AgGridParent implements OnInit {
  @ViewChild('drawer') drawer;
  breadcrumbs$: Observable<any[]>;

  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.admin;
  rowData: any[];
  colDef: ColDef[];
  gridApis: GridApi; // Ensure this is of type GridApi
  api: GridApi; // Ensure this is of type GridApi
  gridWidth: number;
  grants_count: any;
  gridColumnApi: any;
  listOfInputs = {
    name: {
      name: 'name',
      type: 'input',
      control: 'name',
    },
    status: {
      name: 'status',
      type: 'selector',
      control: 'status',
      data: statusGrant,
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
      { headerName: 's.no', field: 'number', width: 100 },
      { headerName: 'name', field: 'title', width: 440 },
      {
        headerName: 'deadline',
        field: 'project_end_deadline',
        width: 250,
      },
      {
        headerName: 'type',
        field: 'grant_type',
        width: 300,
        valueGetter: (params) =>
          params.data.grant_type ? params.data.grant_type : '-',
        // cellRenderer: (params) => {
        //   if (params.value !== '-') {
        //     return params.value;
        //   }
        //   // Render fallback text with custom styling
        //   const span = document.createElement('span');
        //   span.innerText = this.translateChild.instant('admin.click-add-type');
        //   span.style.fontSize = '12px';
        //   span.style.fontStyle = 'italic';
        //   span.style.color = '#888';
        //   return span;
        // },
      },
      {
        headerName: 'status',
        field: 'status',
        width: 150,
        cellRenderer: StatusComponent,
        cellRendererParams: {
          myParam: 3,
        },
      },
    ];
    this.gridOptions = {
      rowSelection: 'single',

      onGridReady: (e) => {
        this.api = e.api;
        e.api.sizeColumnsToFit();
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
        autoHeight: true,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  gridReady(params: GridReadyEvent) {
    this.gridApis = params.api;
    this.gridColumnApi = params.columnApi;
    // this.gridColumnApi.autoSizeAllColumns(); // Fits columns based on cell content
    params.api.refreshHeader();
    this.getGrantList();
  }

  rowClicked(e: RowClickedEvent) {
    const columnClick =
      e?.api?.getFocusedCell()?.column.getColId().toString() ?? '';
    const columns = ['number', 'name', 'city', 'area', 'industry'];
    if (columnClick !== 'status') {
      this.router.navigate(['dashboard/grants', e.data.id]);
    }
    return;
  }

  getGrantList() {
    this.adminService
      .getGrantList(
        this.paginationConfig.current_page,
        this.paginationConfig.filter
      )
      .subscribe((res: any) => {
        this.rowData = res.data ? res.data : [];
        this.grants_count = res.grants_count;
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
    this.getGrantList();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getGrantList();
  }
  openFilter() {
    this.drawer.toggle();
  }
}
