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
import { statusArticle } from 'src/app/shared/constant/filter.constant';
import { StatusComponent } from '../../../shared/cell-renderer/status/status.component';
import { ActionComponent } from '../../../shared/cell-renderer/action/action.component';

@Component({
  selector: 'app-admin-articles',
  templateUrl: './admin-articles.component.html',
  styleUrls: ['./admin-articles.component.scss'],
})
export class AdminArticlesComponent extends AgGridParent implements OnInit {
  @ViewChild('drawer') drawer;
  breadcrumbs$: Observable<any[]>;

  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.admin;
  rowData: any[];
  colDef: ColDef[];
  gridApis: GridApi;
  api: GridApi;
  gridWidth: number;
  articles_count: number;
  gridColumnApi: any;
  listOfInputs = {
    topics: {
      name: 'topic',
      type: 'selector',
      control: 'topic',
      data: [],
      callApiFunction: () => this.adminService.getTags(),
    },
    specialists: {
      name: 'specialist',
      type: 'selector',
      control: 'specialist',
      data: [],
      callApiFunction: () => this.adminService.getSpecialist(),
    },
    status: {
      name: 'status',
      type: 'selector',
      control: 'status',
      data: statusArticle,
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
      { headerName: 's.no', field: 'number', width: 70 },
      { headerName: 'title', field: 'title' },
      { headerName: 'specialist', field: 'specialist', width: 180 },
      {
        headerName: 'published_date',
        field: 'published_date',
        width: 180,
        valueGetter: (params) =>
          params.data.published_date ? params.data.published_date : '-',
      },
      { headerName: 'created_date', field: 'created_date', width: 180 },
      {
        headerName: 'topics',
        field: 'topics',
        valueGetter: (params) =>
          params.data.topics.length !== 0
            ? params.data.topics.map((topic) => topic.name).join(', ')
            : '-',
      },
      {
        headerName: 'status',
        field: 'status',
        cellRenderer: StatusComponent,
        cellRendererParams: {
          myParam: 2,
        },
        width: 120,
      },
      {
        headerName: 'action',
        field: 'action',
        cellRenderer: ActionComponent,
        cellRendererParams: {
          myParam: 3,
        },
        width: 100,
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
    this.getArticles();
  }

  rowClicked(e: RowClickedEvent) {
    const columnClick =
      e?.api?.getFocusedCell()?.column.getColId().toString() ?? '';
    const columns = ['number', 'title', 'city', 'area', 'industry'];
    if (columnClick !== 'action') {
      this.router.navigate(['dashboard/articles', e.data.id]);
    }
    return;
  }

  getArticles() {
    this.adminService
      .getArticles(
        this.paginationConfig.current_page,
        this.paginationConfig.filter
      )
      .subscribe((res: any) => {
        this.rowData = res.data ? res.data : [];
        this.articles_count = res.articles_count;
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
    this.getArticles();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getArticles();
  }
  openFilter() {
    this.drawer.toggle();
  }
}
