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
  area,
  city,
  statusAdmin,
} from 'src/app/shared/constant/filter.constant';
import { StatusComponent } from '../../../shared/cell-renderer/status/status.component';
import { ActionComponent } from '../../../shared/cell-renderer/action/action.component';
import { NameCellComponent } from '../../../shared/cell-renderer/name-cell/name-cell.component';

@Component({
  selector: 'app-admin-specialist',
  templateUrl: './admin-specialist.component.html',
  styleUrls: ['./admin-specialist.component.scss'],
})
export class AdminSpecialistComponent extends AgGridParent implements OnInit {
  @ViewChild('drawer') drawer;
  breadcrumbs$: Observable<any[]>;

  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.admin;
  rowData: any[];
  colDef: ColDef[];
  gridApis: GridApi;
  api: GridApi;
  gridWidth: number;
  gridColumnApi: any;
  specialist_count: any;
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
    status: {
      name: 'status',
      type: 'selector',
      control: 'status',
      data: statusAdmin,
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
      { headerName: 'name', field: 'name', cellRenderer: NameCellComponent ,width:275 },
      { headerName: 'city', field: 'city' , width: 225},
      { headerName: 'area', field: 'area',width:275 },
      {
        headerName: 'status',
        field: 'status',
        cellRendererParams: {
          myParam:1,
        },
        cellRenderer: StatusComponent,
        // width: 100,
      },
      {
        headerName: 'action',
        field: 'action',
        cellRendererParams: {
          myParam: 2,
        },
        cellRenderer: ActionComponent,
        width: 150,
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
    this.getSpecialistList();
  }

  rowClicked(e: RowClickedEvent) {
    const columnClick =
      e?.api?.getFocusedCell()?.column.getColId().toString() ?? '';
    const columns = ['number', 'name', 'city', 'area', 'industry','status'];
    if (columns.includes(columnClick)) {
      this.router.navigate(['dashboard/specialists', e.data.id]);
    }
    return;
  }

  getSpecialistList() {
    this.adminService
      .getSpecialistList(
        this.paginationConfig.current_page,
        this.paginationConfig.filter
      )
      .subscribe((res: any) => {
        this.rowData = res.data ? res.data : [];
        this.specialist_count = res.specialist_count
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
    this.getSpecialistList();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getSpecialistList();
  }
  openFilter() {
    this.drawer.toggle();
  }
}
