import { Component, OnInit } from '@angular/core';
import { AgGridParent } from '../../ag-grid-parent.class';
import { AdminService } from '../../admin-service.service';
import { TranslateService } from '@ngx-translate/core';
import { EMPTY } from 'rxjs';
import {
  ColDef,
  GridApi,
  GridReadyEvent,
  RowClickedEvent,
} from 'ag-grid-community';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridAngular } from 'ag-grid-angular'; // Angular Data Grid Component


@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.scss'],
})
export class CompaniesComponent extends AgGridParent implements OnInit {
  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.adminManagment;
  private rowData: any[];
  colDefs: ColDef[] = [
    { field: 'make' },
    { field: 'model' },
    { field: 'price' }
  ];

  rowDataa = [
    { make: 'Toyota', model: 'Celica', price: 35000 },
    { make: 'Ford', model: 'Mondeo', price: 32000 },
    { make: 'Porsche', model: 'Boxster', price: 72000 }
  ];
  constructor(
    public translateChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: DialogService,
    private adminService: AdminService
  ) {
    super(translateChild);
    // this.columnDefs = [
    //   { field: 'make' },
    //   { field: 'model' },
    //   { field: 'price' }
    // ];
  
    // this.rowData = [
    //   { make: 'Toyota', model: 'Celica', price: 35000 },
    //   { make: 'Ford', model: 'Mondeo', price: 32000 },
    //   { make: 'Porsche', model: 'Boxster', price: 72000 }
    // ];
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        // headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
  gridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    params.api.refreshHeader();
    // this.getCompaniesList()
    // this.getUsersList();
    // this.usersManagementService.getAllGroups().subscribe(res => {
    //   this.listOfInputs['groups'].data = res.data;
    // });
    // this.usersManagementService.getAllRoles().subscribe(res => {
    //   this.listOfInputs['roles'].data = res;
    // });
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
        // this.rowData = res.data ? res.data : [];
        // this.gridApi.setGridOption('rowData', this.rowData);
        this.gridApi?.refreshCells({ force: true });
        // this.catchColumnsMeta(res.meta);
        if (res.meta) this.paginationConfig.last_page = res.meta.last_page;
      });
  }
}
