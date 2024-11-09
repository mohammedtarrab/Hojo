import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-name-cell',
  templateUrl: './name-cell.component.html',
  styleUrls: ['./name-cell.component.scss'],
})
export class NameCellComponent implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  agInit(params: ICellRendererParams<any, any, any>): void {
    this.params = params;
  }
  refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }
}
