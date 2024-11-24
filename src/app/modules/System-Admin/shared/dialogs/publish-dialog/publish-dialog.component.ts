import {
  Component,
  EventEmitter,
  Inject,
  Output,
  ViewChild,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { AdminService } from '../../../admin-service.service';

@Component({
  selector: 'app-publish-dialog',
  templateUrl: './publish-dialog.component.html',
  styleUrls: ['./../accepte/accepte.component.scss'],
})
export class PublishDialogComponent {
  text = 'are-you-sure-you-want-to-accept';
  @Output() eventEmitter: EventEmitter<boolean> = new EventEmitter<boolean>();

  @ViewChild('dialogContainer') dialogContainer: HTMLElement;

  constructor(
    private translate: TranslateService,
    private service: AdminService,
    private dialog: MatDialog,
    private dialogRef: MatDialogRef<PublishDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  closeDialog() {
    this.dialogRef ? this.dialogRef.close() : this.dialog.closeAll();
  }

  ngOnInit(): void {}
  accept() {
    this.service.publishArticle(this.data.id).subscribe((res) => {
      this.dialogRef.close(res.data.published_date);
    });
  }
  onCancel() {
    this.dialogRef.close(false);
  }
}
