import { NoopScrollStrategy } from '@angular/cdk/overlay';
import { ComponentType } from '@angular/cdk/portal';
import { Injectable, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { take } from 'rxjs';
/** For viewing the passed dialog component with some configurations */
@Injectable({
  providedIn: 'root',
})
export class DialogService {
  size = {
    s: { width: '376px', height: '557px' },
    m: { width: '352px', height: '386px' },
    l: { width: '536px  ', height: '469px' },
    sl: { width: '536px  ', height: '305px' },
    xl: { width: '720px', height: '438px' },
  };

  constructor(private dialog: MatDialog) {}

  openDialog(
    component: ComponentType<any> | TemplateRef<any>,
    options: {
      width?: string;
      height?: string;
      size?: 's' | 'm' | 'l' | 'sl' | 'xl';
      panelClass?: string;
      backdropClass?: string;
      data?: any;
    } = {
      width: '100%',
      height: '60vh',
      size: 'l',
      panelClass: 'custom-dialog-container',
      backdropClass: 'backdropBackground',
    }
    // gridApi?: GridApi
  ) {
    if (options?.size === undefined) {
      return this.dialog
        .open(component, {
          ...options,
          scrollStrategy: new NoopScrollStrategy(),
        })
        .afterClosed()
        .pipe(take(1));
    }
    return this.dialog
      .open(component, {
        ...options,
        width: this.size[options?.size]?.width,
        height: this.size[options?.size]?.height,
        scrollStrategy: new NoopScrollStrategy(),
      })
      .afterClosed()
      .pipe(take(1));
  }
  closeAll() {
    this.dialog.closeAll();
  }
}
