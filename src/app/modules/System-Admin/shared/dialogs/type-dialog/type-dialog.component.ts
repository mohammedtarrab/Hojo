import { Component, Inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AdminService } from '../../../admin-service.service';

@Component({
  selector: 'app-type-dialog',
  templateUrl: './type-dialog.component.html',
  styleUrls: ['./type-dialog.component.scss'],
})
export class TypeDialogComponent {
  constructor(
    private service: AdminService,
    public dialogRef: MatDialogRef<TypeDialogComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: { type: any; controlname: FormControl; id: any }
  ) {}
  TypeEvent() {
    if (this.data.controlname.invalid) {
      this.data.controlname.markAsTouched();
      return;
    }
    const name = this.data.controlname.value;
    console.log(name);
    if (this.data.type === 'add') {
      this.dialogRef.close(true)
      // this.service.addGrantType(name).subscribe((res) => {});
    } else {
      this.service.updateGrantType(this.data.id, name).subscribe({
        next: (res) => {
          this.dialogRef.close(true);
        },
        error: () => {
          this.data.controlname.reset();
          this.dialogRef.close(false);
        },
      });
    }
  }
  cancel() {
    this.data.controlname.reset();
    this.dialogRef.close(false);
  }
}
