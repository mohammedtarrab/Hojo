import { Component } from '@angular/core';
import { INoRowsOverlayAngularComp } from 'ag-grid-angular';
import { INoRowsOverlayParams } from 'ag-grid-community';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'app-overlay',
  templateUrl: './overlay.component.html',
  styleUrls: ['./overlay.component.scss'],
})
export class OverlayComponent implements INoRowsOverlayAngularComp {
  public accessTranslation = 'overlay';
  public params: INoRowsOverlayParams & { noRowsMessageFunc: () => string };
  public noRowsToShow: AnimationOptions = {
    path: '../../../../../../../assets/icons/json/not-data-found.json',
  };

  agInit(
    params: INoRowsOverlayParams & { noRowsMessageFunc: () => string }
  ): void {
    console.log(this.params);
    this.params = params;
  }
}
