import { Component, Inject } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { GridApi, ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccepteComponent } from '../../dialogs/accepte/accepte.component';
import { FormControl } from '@angular/forms';
import { RejectComponent } from '../../dialogs/reject/reject.component';
import { PublishDialogComponent } from '../../dialogs/publish-dialog/publish-dialog.component';

@Component({
  selector: 'app-action',
  templateUrl: './action.component.html',
  styleUrls: ['./action.component.scss'],
})
export class ActionComponent implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public gridApi: GridApi;

  public myParam: any;

  row: FormControl = new FormControl('');
  constructor(private dialog: DialogService) {}
  agInit(params: any): void {
    this.params = params;
    this.myParam = params.myParam;
    this.gridApi = params.api;
  }
  refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }
  accept() {
    this.dialog
      .openDialog(
        this.myParam !== 3 ? AccepteComponent : PublishDialogComponent,
        {
          size: 'm',
          data: {
            name: this.params?.data?.name,
            email: this.getType,
            myParam: this.myParam,
            id: this.params.data.id,
          },
        }
      )
      .subscribe((res) => {
        if (res) {
          console.log(res);
          if (this.myParam !== 3) {
            this.params.data.status = 1;
          } else {
            this.params.data.status = 2;
            this.params.data.published_date = res;
          }
          this.gridApi.refreshCells({
            rowNodes: [this.params.node],
            force: true,
          });

          this.dialog.closeAll();
        }
      });
  }
  get getType(): string {
    switch (this.myParam) {
      case 1:
        return 'company';
      case 2:
        return 'specialist';
      case 3:
        return 'article';
      default:
        return '';
    }
  }
  reject() {
    // reject/user/request
    // reject/article
    this.dialog
      .openDialog(RejectComponent, {
        size: 'm',
        data: {
          name: this.params?.data?.name,
          email: this.getType,
          id: this.params.data.id,
          row: this.row,
        },
      })
      .subscribe((res) => {
        if (res) {
          this.params.api.applyTransaction({
            remove: [{ id: this.params.data.id }],
          });
          // this.params.api.redrawRows({ rowNodes: [this.row.value] });
          this.dialog.closeAll();
        }
      });
  }
  get showCell(): boolean {
    const data = this.params?.data;
    const source = data.published_date || data.project_end_deadline;
    if (!!source) return +data.status === 1 ? true : false;
    else return +data.status === 0 ? true : false;
  }
}
