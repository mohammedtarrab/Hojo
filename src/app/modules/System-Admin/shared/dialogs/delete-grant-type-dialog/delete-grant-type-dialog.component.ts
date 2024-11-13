import { Component, Inject, Input } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AdminService } from '../../../admin-service.service';

@Component({
  selector: 'app-delete-grant-type-dialog',
  templateUrl: './delete-grant-type-dialog.component.html',
  styleUrls: ['./delete-grant-type-dialog.component.scss'],
})
export class DeleteGrantTypeDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<DeleteGrantTypeDialogComponent>,
    private service: AdminService
  ) {}

  onDelete(): void {
    this.service.deleteGrantType(this.data.id).subscribe({
      next: (res) => {
        this.dialogRef.close(res.grant_type_count);
      },
      error: () => {
        this.dialogRef.close(false);
      },
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
