import { Component, Inject } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccepteComponent } from '../../dialogs/accepte/accepte.component';
import { FormControl, UntypedFormControl } from '@angular/forms';
import { RejectComponent } from '../../dialogs/reject/reject.component';

@Component({
  selector: 'app-action',
  templateUrl: './action.component.html',
  styleUrls: ['./action.component.scss'],
})
export class ActionComponent implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  row: FormControl = new FormControl('');
  constructor(private dialog: DialogService) {}
  agInit(params: ICellRendererParams<any, any, any>): void {
    this.params = params;
  }
  refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }
  accept() {
    this.dialog
      .openDialog(AccepteComponent, {
        size: 'm',
        data: {
          name: this.params?.data?.name,
          email: 'company',
          id: this.params.data.id,
        },
      })
      .subscribe((res) => {
        if (res) {
          this.params.data.status = 1;
          this.dialog.closeAll();
        }
      });
  }
  reject() {
    console.log(this.row.value);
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
}
