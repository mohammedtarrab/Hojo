import { Component, Inject } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccepteComponent } from '../../dialogs/accepte/accepte.component';
import { FormControl, UntypedFormControl } from '@angular/forms';
import { RejectComponent } from '../../dialogs/reject/reject.component';
import { PublishDialogComponent } from '../../dialogs/publish-dialog/publish-dialog.component';

@Component({
  selector: 'app-action',
  templateUrl: './action.component.html',
  styleUrls: ['./action.component.scss'],
})
export class ActionComponent implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public myParam: any;

  row: FormControl = new FormControl('');
  constructor(private dialog: DialogService) {}
  agInit(params: ICellRendererParams<any, any, any>): void {
    this.params = params;
    // this.myParam = params.myParam;
  }
  refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }
  accept() {
    var check: boolean =
      this.params.data.published_date !== null ||
      this.params.data.published_date !== undefined;
    this.dialog
      .openDialog(!check ? AccepteComponent : PublishDialogComponent, {
        size: 'm',
        data: {
          name: this.params?.data?.name,
          email: 'company',
          id: this.params.data.id,
        },
      })
      .subscribe((res) => {
        if (res) {
          this.params.data.status = !check ? 1 : 2;
          this.dialog.closeAll();
        }
      });
  }
  reject() {
    var check: boolean =
    this.params.data.published_date !== null ||
    this.params.data.published_date !== undefined;
    this.dialog
      .openDialog(RejectComponent, {
        size: 'm',
        data: {
          name: this.params?.data?.name,
          email: 'company',
          id: this.params.data.id,
          row: this.row,
        },
      })
      .subscribe((res) => {
        if (res) {
          // this.params.api.applyTransaction({
          //   remove: [{ id: this.params.data.id }],
          // });
          // this.params.api.redrawRows({ rowNodes: [this.row.value] });
          this.dialog.closeAll();
        }
      });
  }
  get showCell(): boolean {
    const data = this.params?.data;
    const source = data.published_date || data.project_end_deadline;
    if (!!source) return data.status === 1 ? true : false;
    else return data.status === 0 ? true : false;
  }
}
