import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-delete-dialog',
  templateUrl: './delete-dialog.component.html',
  styleUrls: ['./delete-dialog.component.scss'],
})
export class DeleteDialogComponent {
  constructor(private dialogRef: MatDialogRef<DeleteDialogComponent>) {}

  // Method for when the delete button is clicked
  onDelete(): void {
    this.dialogRef.close(true); // Return true when delete is confirmed
  }

  // Method for when the cancel button is clicked
  onCancel(): void {
    this.dialogRef.close(false); // Return false when delete is canceled
  }
}
