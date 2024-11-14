import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  styleUrls: ['./status.component.scss'],
})
export class StatusComponent implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public myParam: any;
  agInit(params: any): void {
    this.params = params;
    this.myParam = params.myParam;
  }
  refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }
  get determineStatus(): string {
    const status = +this.params.data.status;
    if (this.myParam === 1) {
      return status === 0 ? 'pending' : 'active';
    } else {
      if (status === 1) return 'pending';
      else return this.myParam === 2 ? 'published' : 'active';
    }
  }
}
