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
import { statusAdmin } from 'src/app/shared/constant/filter.constant';
import { StatusComponent } from '../../../shared/cell-renderer/status/status.component';
import { ActionComponent } from '../../../shared/cell-renderer/action/action.component';
import { TypeActionComponent } from '../../../shared/cell-renderer/type-action/type-action.component';
import { TypeDialogComponent } from '../../../shared/dialogs/type-dialog/type-dialog.component';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-grant-types',
  templateUrl: './grant-types.component.html',
  styleUrls: ['./grant-types.component.scss'],
})
export class GrantTypesComponent extends AgGridParent implements OnInit {
  breadcrumbs$: Observable<any[]>;
  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.admin;
  grantTypeName = new FormControl('', Validators.required);
  rowData: any[];
  colDef: ColDef[];
  gridApis: GridApi; // Ensure this is of type GridApi
  api: GridApi; // Ensure this is of type GridApi
  gridWidth: number;
  gridColumnApi: any;
  constructor(
    public translateChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: DialogService,
    private adminService: AdminService
  ) {
    super(translateChild);
    this.colDef = [
      { headerName: 's.no', field: 'number', width: 300 },
      { headerName: 'type_name', field: 'name', width: 300 },
      {
        headerName: 'number_of_grants',
        field: 'number_of_grants',
        width: 300,
      },
      {
        headerName: 'action',
        field: 'action',
        width: 300,
        cellRenderer: TypeActionComponent,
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
    params.api.refreshHeader();
    this.getGrantTypeList();
  }

  addGrantType() {
    this.dialog
      .openDialog(TypeDialogComponent, {
        size: 'sl',
        data: {
          type: 'add',
          controlname: this.grantTypeName,
        },
      })
      .subscribe((added) => {
        if (added) {
          this.adminService
            .addGrantType(this.grantTypeName.value || '')
            .subscribe((res) => {
              const newGrantType = { ...res.data };
              this.api.applyTransaction({ add: [newGrantType] });
              const itemsOnCurrentPage = this.api.getDisplayedRowCount();
              const currentPageSize = 9;

              if (itemsOnCurrentPage > currentPageSize) {
                this.paginationConfig.current_page += 1;
                this.getGrantTypeList();
              }

              // Optionally clear the form control
              this.grantTypeName.reset();
            });
        } else {
          this.grantTypeName.reset();
        }
      });
  }
  getGrantTypeList() {
    this.adminService
      .getGrantTypeList(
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
    this.getGrantTypeList();
  }
}
