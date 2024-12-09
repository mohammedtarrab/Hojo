import { Component, Inject } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { comments } from 'src/app/modules/Specialist/interface/comments.interface';

@Component({
  selector: 'app-replay',
  templateUrl: './replay.component.html',
  styleUrls: ['./replay.component.scss'],
})
export class ReplayComponent {
  constructor(
    public dialogRef: MatDialogRef<ReplayComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: { comment: comments; replay: UntypedFormControl }
  ) {}
  replay() {
    if (this.data.replay.value.length === 0) return;
    this.dialogRef.close(true);
  }
  cancel() {
    this.dialogRef.close(false);
  }
}
