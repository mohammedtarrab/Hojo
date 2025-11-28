import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { FormControl, Validators } from '@angular/forms';
import { TypeDialogComponent } from '../../dialogs/type-dialog/type-dialog.component';
import { DeleteGrantTypeDialogComponent } from '../../dialogs/delete-grant-type-dialog/delete-grant-type-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { noWhitespaceValidator } from 'src/app/shared/validators/noWhitespace.validator';

@Component({
  selector: 'app-type-action',
  templateUrl: './type-action.component.html',
  styleUrls: ['./type-action.component.scss'],
})
export class TypeActionComponent implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public componentParent: ICellRendererParams;
  row: FormControl = new FormControl('');
  controlName = new FormControl('', [
    Validators.required,
    noWhitespaceValidator(),
  ]);
  constructor(private dialog: DialogService, private closeDialog: MatDialog) {}
  agInit(params: ICellRendererParams<any, any, any>): void {
    this.params = params;
    this.componentParent = params.context.componentParent;
  }
  refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }
  edit() {
    this.controlName.setValue(this.params.data.name),
      this.dialog
        .openDialog(TypeDialogComponent, {
          size: 'sl',
          data: {
            type: 'edit',
            controlname: this.controlName,
            id: this.params.data.id,
          },
        })
        .subscribe((res) => {
          if (res) {
            this.params.data.name = this.controlName.value;
            this.params.api.refreshCells();
          } else {
            this.controlName.setValue(this.params.data.name);
          }
        });
  }
  deleted() {
    if (this.params.data.can_delete === 0) return;
    this.dialog
      .openDialog(DeleteGrantTypeDialogComponent, {
        size: 'm',
        data: {
          id: this.params.data.id,
          row: this.row,
        },
      })
      .subscribe((res) => {
        if (res) {
          if (typeof res !== 'boolean' && typeof res === 'number') {
            this.componentParent['grant_type_count'] = res;
          }
          this.params.api.applyTransaction({
            remove: [{ id: this.params.data.id }],
          });
          this.params.api.redrawRows({ rowNodes: [this.row.value] });
        }
      });
  }
}
