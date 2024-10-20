import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-work-experience-dialog',
  templateUrl: './work-experience-dialog.component.html',
  styleUrls: ['./work-experience-dialog.component.scss'],
})
export class WorkExperienceDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialgoRef: DialogRef<WorkExperienceDialogComponent>
  ) {}
  closeDialog() {
    this.dialgoRef.close();
  }
}
