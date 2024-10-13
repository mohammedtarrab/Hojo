import { Component, EventEmitter, Output } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss'],
})
export class LogoutComponent {
  constructor(private dialogRef: MatDialogRef<LogoutComponent>) {}
  closeDialgo(e) {
    this.dialogRef.close(e);
  }
}
